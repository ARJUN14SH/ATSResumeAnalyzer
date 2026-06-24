import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Rocket, Sparkles } from "lucide-react";
import { useAuth } from "../state/AuthContext.jsx";

export default function Auth() {
  const { user, login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "maya@example.com", password: "Candidate123!" });
  const [error, setError] = useState("");

  if (user) return <Navigate to="/" />;

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      if (mode === "login") await login(form.email, form.password);
      else await register(form.name, form.email, form.password);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-hero">
        <div className="brand auth-brand"><span className="brand-mark"><Rocket size={17} /></span> RocketMatch <span className="beta">Beta</span></div>
        <p className="eyebrow">Candidate intelligence</p>
        <h1>Resume-ready roles with signal, context, and momentum.</h1>
        <p>Upload your resume, tune your preferences, and discover jobs ranked by fit, skills, and career signal.</p>
        <div className="auth-signal-card" aria-hidden="true">
          <span className="orb"></span>
          <small>The fit report</small>
          <strong>Frontend AI Builder</strong>
          <div className="tag-row">
            <span>Skills 94%</span>
            <span>Growth role</span>
            <span>Remote</span>
          </div>
        </div>
      </section>
      <form className="auth-card" onSubmit={submit}>
        <Sparkles />
        <h2>{mode === "login" ? "Welcome back" : "Create account"}</h2>
        {mode === "register" && <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />}
        <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <p className="error">{error}</p>}
        <button>{mode === "login" ? "Log in" : "Sign up"}</button>
        <button type="button" className="ghost" onClick={() => setMode(mode === "login" ? "register" : "login")}>
          {mode === "login" ? "Need an account?" : "Already have an account?"}
        </button>
      </form>
    </main>
  );
}
