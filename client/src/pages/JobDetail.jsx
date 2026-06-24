import { useParams } from "react-router-dom";
import { Seo } from "../components/Seo.jsx";
import { useFetch } from "../hooks/useFetch.js";

export default function JobDetail() {
  const { id } = useParams();

  const { data, loading } = useFetch(
    `/jobs/${id}`,
    { job: null }
  );

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!data?.job) {
    return <p>Job not found.</p>;
  }

  const { job } = data;

  return (
    <>
      <Seo
        title={job.title}
        description={job.description}
      />

      <section className="panel">
        <p className="eyebrow">
          Job Role
        </p>

        <h1>{job.title}</h1>

        <div className="tag-row">
          {job.location && (
            <span>{job.location}</span>
          )}

          {job.workplace && (
            <span>{job.workplace}</span>
          )}

          {job.seniority && (
            <span>{job.seniority}</span>
          )}
        </div>
      </section>

      <section className="panel">
        <h2>Description</h2>

        <p>{job.description}</p>
      </section>

      {job.requiredSkills?.length > 0 && (
        <section className="panel">
          <h2>Required Skills</h2>

          <div className="tag-row">
            {job.requiredSkills.map(
              (skill) => (
                <span key={skill}>
                  {skill}
                </span>
              )
            )}
          </div>
        </section>
      )}

      {job.tools?.length > 0 && (
        <section className="panel">
          <h2>Tools</h2>

          <div className="tag-row">
            {job.tools.map((tool) => (
              <span key={tool}>
                {tool}
              </span>
            ))}
          </div>
        </section>
      )}
    </>
  );
}