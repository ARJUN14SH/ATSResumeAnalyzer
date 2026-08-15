import { useEffect, useState } from "react";
import { Seo } from "../components/Seo.jsx";
import { getRoles, createRole, deleteRole } from "../api/jobs.api.js";

export default function Admin() {
  const [roles, setRoles] = useState([]);
  const [title, setTitle] = useState("");
  const [requiredSkills, setRequiredSkills] = useState("");
  const [tools, setTools] = useState("");
  const [seniority, setSeniority] = useState("Mid");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function asList(value) {
    return value.split(",").map((item) => item.trim()).filter(Boolean);
  }

  async function loadRoles() {
    try {
      const res = await getRoles();
      setRoles(res.data.roles || []);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  useEffect(() => {
    loadRoles();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      setLoading(true);
      setError("");

      await createRole({
        title,
        requiredSkills: asList(requiredSkills),
        tools: asList(tools),
        seniority
      });

      setTitle("");
      setRequiredSkills("");
      setTools("");

      loadRoles();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteRole(id);

      setRoles((prev) =>
        prev.filter((role) => role._id !== id)
      );
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  return (
    <>
      <Seo title="Admin" />

      <section className="section-head">
        <div>
          <p className="eyebrow">ADMIN PANEL</p>
          <h2>Manage Roles</h2>
        </div>
      </section>

      <section className="panel">
        <form onSubmit={handleCreate}>
          <label>
            Role Title
            <input
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              placeholder="Frontend Developer"
            />
          </label>

          <label>
            Required Skills
            <input
              value={requiredSkills}
              onChange={(event) => setRequiredSkills(event.target.value)}
              placeholder="React, JavaScript, TypeScript"
              required
            />
          </label>

          <label>
            Tools
            <input
              value={tools}
              onChange={(event) => setTools(event.target.value)}
              placeholder="Git, Figma, Vite"
            />
          </label>

          <label>
            Seniority
            <select value={seniority} onChange={(event) => setSeniority(event.target.value)}>
              <option value="Junior">Junior</option>
              <option value="Mid">Mid</option>
              <option value="Senior">Senior</option>
            </select>
          </label>

          <button disabled={loading}>
            {loading ? "Creating..." : "Create Role"}
          </button>
          {error && <p className="error" role="alert">{error}</p>}
        </form>
      </section>

      <section className="panel">
        <h3>Available Roles</h3>

        <div className="list">
          {roles.map((role) => (
            <div
              key={role._id}
              className="list-item"
            >
              <strong>{role.title}</strong>

              <button
                onClick={() =>
                  handleDelete(role._id)
                }
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
