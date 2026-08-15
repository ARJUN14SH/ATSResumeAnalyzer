import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo.jsx";
import { useFetch } from "../hooks/useFetch.js";

export default function Roles() {
  const [search, setSearch] = useState("");

  const path = useMemo(
    () => `/roles?search=${encodeURIComponent(search)}`,
    [search]
  );

  const { data, loading, error } = useFetch(path, { roles: [] });

  return (
    <>
      <Seo title="Roles" />

      <section className="section-head">
        <div>
          <p className="eyebrow">Role Intelligence</p>

          <h2>Explore Career Roles</h2>

          <p>
            Understand what skills, tools, and expectations define each role.
          </p>
        </div>

        <input
          className="search"
          placeholder="Search roles (Frontend, AI, Backend...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      {error ? (
        <p className="error" role="alert">{error}</p>
      ) : loading ? (
        <p>Loading roles...</p>
      ) : data.roles?.length ? (
        <div className="card-grid">
          {data.roles.map((role) => (
            <article key={role._id} className="card">
              <h3>{role.title}</h3>

              <p>{role.description}</p>

              <div className="tag-row">
                {role.requiredSkills?.slice(0, 6).map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>

              <div className="tag-row">
                {role.tools?.slice(0, 6).map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <p className="meta">Seniority: {role.seniority}</p>
              <Link className="text-link" to={`/roles/${role._id}`}>
                View role details
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <section className="panel">
          <h3>No roles found</h3>
          <p>Try adjusting search terms.</p>
        </section>
      )}
    </>
  );
}
