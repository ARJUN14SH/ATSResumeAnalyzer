import { useEffect, useState } from "react";
import { Seo } from "../components/Seo.jsx";
import { getRoles, createRole, deleteRole } from "../api/jobs.api.js";

export default function Admin() {
  const [roles, setRoles] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadRoles() {
    try {
      const res = await getRoles();
      setRoles(res.roles || []);
    } catch (err) {
      console.log(err);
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

      await createRole({
        title
      });

      setTitle("");

      loadRoles();
    } catch (err) {
      console.log(err);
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
      console.log(err);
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

          <button disabled={loading}>
            {loading ? "Creating..." : "Create Role"}
          </button>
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