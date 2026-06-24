import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { Layout } from "./components/Layout.jsx";
import { useAuth } from "./state/AuthContext.jsx";

import Admin from "./pages/Admin.jsx";
import Auth from "./pages/Auth.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import JobDetail from "./pages/JobDetail.jsx";
import Roles from "./pages/Roles.jsx";
import Matches from "./pages/Matches.jsx";
import Resume from "./pages/Resume.jsx";

function Protected({ children, admin = false }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="center-panel">
        Loading...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" />;
  }

  if (admin && user.role !== "admin") {
    return <Navigate to="/" />;
  }

  return children;
}

export default function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    document.documentElement.dataset.theme =
      theme;

    localStorage.setItem(
      "theme",
      theme
    );
  }, [theme]);

  return (
    <Routes>
      <Route
        path="/auth"
        element={<Auth />}
      />

      <Route
        path="/*"
        element={
          <Protected>
            <Layout
              theme={theme}
              setTheme={setTheme}
            >
              <Routes>
                <Route
                  path="/"
                  element={<Dashboard />}
                />

                <Route
                  path="/resume"
                  element={<Resume />}
                />

                <Route
                  path="/matches"
                  element={<Matches />}
                />

                <Route
                  path="/jobs"
                  element={<Roles />}
                />

                <Route
                  path="/jobs/:id"
                  element={<JobDetail />}
                />

                <Route
                  path="/admin"
                  element={
                    <Protected admin>
                      <Admin />
                    </Protected>
                  }
                />
              </Routes>
            </Layout>
          </Protected>
        }
      />
    </Routes>
    
  );
}