import {
  FileText,
  LayoutDashboard,
  LogOut,
  Moon,
  Rocket,
  Shield,
  Sparkles,
  Sun,
  UserRound,
  BriefcaseBusiness
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/resume", label: "Resume", icon: FileText },
  { to: "/roles", label: "Roles", icon: BriefcaseBusiness },
  { to: "/matches", label: "Matches", icon: Sparkles },
  { to: "/admin", label: "Admin", icon: Shield, admin: true }
];

export function Layout({ children, theme, setTheme }) {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink className="brand" to="/">
          <span className="brand-mark">
            <Rocket size={17} />
          </span>
          <span>ResumeAI</span>
        </NavLink>

        <nav>
          {links
            .filter((link) => !link.admin || user?.role === "admin")
            .map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="nav-link"
              >
                <link.icon size={18} />
                {link.label}
              </NavLink>
            ))}
        </nav>

        <div className="sidebar-footer">
          <button
            className="icon-text"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
          >
            {theme === "dark" ? (
              <Sun size={18} />
            ) : (
              <Moon size={18} />
            )}
          </button>

          <button
            className="icon-text"
            aria-label="Log out"
            title="Log out"
            onClick={logout}
          >
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      <main>
        <header className="topbar">
          <div>
            <p className="eyebrow">
              ATS Resume Analyzer
            </p>

            <h1>
              {user
                ? `Welcome, ${user.name}`
                : "Resume Analyzer"}
            </h1>
          </div>

          {user && (
            <span className="role-pill">
              <UserRound size={15} />
              {user.role}
            </span>
          )}
        </header>

        {children}
      </main>
    </div>
  );
}
