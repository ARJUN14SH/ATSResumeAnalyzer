import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

import {
  login as loginApi,
  register as registerApi,
  getCurrentUser
} from "../api/auth.api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔐 Load user on app start
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    getCurrentUser()
      .then((res) => {
        setUser(res.data.user);
      })
      .catch(() => {
        localStorage.removeItem("token");
        setUser(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // 🔐 LOGIN
  async function login(email, password) {
    const res = await loginApi({ email, password });

    localStorage.setItem("token", res.data.token);
    setUser(res.data.user);

    return res.data.user;
  }

  // 🔐 REGISTER
  async function register(name, email, password) {
    const res = await registerApi({
      name,
      email,
      password
    });

    localStorage.setItem("token", res.data.token);
    setUser(res.data.user);

    return res.data.user;
  }

  // 🔐 LOGOUT
  function logout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      register,
      logout,
      setUser
    }),
    [user, loading]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}