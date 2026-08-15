import { useParams } from "react-router-dom";
import { Seo } from "../components/Seo.jsx";
import { useFetch } from "../hooks/useFetch.js";

export default function RoleDetail() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(`/roles/${id}`, { role: null });

  if (loading) return <p className="empty-state">Loading role...</p>;
  if (error) return <p className="error" role="alert">{error}</p>;
  if (!data?.role) return <p className="empty-state">Role not found.</p>;

  const { role } = data;

  return (
    <>
      <Seo title={role.title} description={role.description} />

      <section className="panel">
        <p className="eyebrow">Target Role</p>
        <h1>{role.title}</h1>
        <div className="tag-row">
          {role.seniority && <span>{role.seniority}</span>}
          {role.industry && <span>{role.industry}</span>}
        </div>
      </section>

      {role.description && (
        <section className="panel">
          <h2>Description</h2>
          <p>{role.description}</p>
        </section>
      )}

      {role.requiredSkills?.length > 0 && (
        <section className="panel">
          <h2>Required Skills</h2>
          <div className="tag-row">
            {role.requiredSkills.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
        </section>
      )}

      {role.tools?.length > 0 && (
        <section className="panel">
          <h2>Tools</h2>
          <div className="tag-row">
            {role.tools.map((tool) => <span key={tool}>{tool}</span>)}
          </div>
        </section>
      )}
    </>
  );
}
