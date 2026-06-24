import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export function JobCard({ job }) {
  return (
    <article className="card">
      <h3>{job.title}</h3>

      <p>
        {job.description?.slice(0, 150)}
      </p>

      <div className="tag-row">
        <span>{job.seniority}</span>
        <span>{job.workplace}</span>
      </div>

      <div className="card-actions">
        <span className="meta">
          <MapPin size={15} />
          {job.location}
        </span>

        <Link
          className="text-link"
          to={`/jobs/${job._id}`}
        >
          View Role
        </Link>
      </div>
    </article>
  );
}

export function MatchCard({ result }) {
  return (
    <article className="card">
      <div className="card-head">
        <h3>{result.job?.title}</h3>

        <span className="score">
          {result.matchScore}%
        </span>
      </div>

      <p>{result.explanation}</p>

      <div className="tag-row">
        {(result.matchedSkills || []).map(
          (skill) => (
            <span key={skill}>
              {skill}
            </span>
          )
        )}
      </div>

      <Link
        className="text-link"
        to={`/jobs/${result.job?._id}`}
      >
        View Details
      </Link>
    </article>
  );
}

export function ResumeCard({ resume }) {
  return (
    <article className="card">
      <h3>{resume.originalName}</h3>

      <p>
        Uploaded{" "}
        {new Date(
          resume.createdAt
        ).toLocaleDateString()}
      </p>

      {resume.profile?.atsScore && (
        <span className="score">
          ATS Score: {resume.profile.atsScore}
        </span>
      )}
    </article>
  );
}