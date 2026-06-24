import { Link } from "react-router-dom";
import {
  FileText,
  Sparkles,
  BriefcaseBusiness,
  Code2
} from "lucide-react";

import { Seo } from "../components/Seo.jsx";
import { useFetch } from "../hooks/useFetch.js";

export default function Dashboard() {
  const { data: matches } = useFetch(
    "/analysis",
    { results: [] }
  );

  const { data: resumes } = useFetch(
    "/resumes/me",
    { resumes: [] }
  );

  const latestResume =
    resumes.resumes?.[0];

  const topMatch =
    matches.results?.[0];

  const atsScore =
    latestResume?.profile?.atsScore || 0;

  return (
    <>
      <Seo title="Dashboard" />

      <section className="hero-band">
        <div>
          <p className="eyebrow">
            AI Resume Matcher
          </p>

          <h2>
            Upload Resume.
            <br />
            Discover Best Roles.
          </h2>

          <p>
            Analyze your resume with AI,
            identify strengths, discover
            skill gaps and instantly find
            the roles that fit you best.
          </p>

          <div className="hero-actions">
            <Link
              className="primary-action"
              to="/resume"
            >
              Upload Resume
            </Link>

            <Link
              className="ghost-link"
              to="/matches"
            >
              View Matches
            </Link>
          </div>
        </div>

        <div className="hero-stack">
          <article className="opportunity-card primary">
            <small>
              AI Recommendation
            </small>

            <div className="hero-score">
              <svg
                viewBox="0 0 120 120"
                width="240"
                height="240"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  className="score-bg"
                />

                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  className="score-progress"
                  strokeLinecap="round"
                  transform="rotate(-90 60 60)"
                  strokeDasharray="314"
                  strokeDashoffset={314 - (314 * atsScore) / 100}
                />
              </svg>

              <div className="score-center">
                <span>ATS</span>

                <strong>{atsScore}</strong>

                {/* qualitative label removed as requested */}
              </div>
            </div>

            <strong>
              {topMatch?.role?.title ||
                "No Analysis Yet"}
            </strong>

            <p
              style={{
                opacity: 0.8,
                marginTop: ".75rem"
              }}
            >
              {topMatch
                ? `${topMatch.matchedSkills?.length || 0} skills matched`
                : "Analyze your resume to discover role matches"}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                marginTop: "1rem",
                fontSize: ".9rem"
              }}
            >
              <span>
                Match Score:
                {" "}
                {topMatch?.roleScore ||
                  "--"}
                %
              </span>

              <span>
                ATS:
                {" "}
                {atsScore}
              </span>
            </div>
          </article>
        </div>
      </section>

      <section className="stats-grid">
        <Metric
          icon={FileText}
          label="ATS Score"
          value={atsScore}
        />

        <Metric
          icon={BriefcaseBusiness}
          label="Role Matches"
          value={
            matches.results?.length || 0
          }
        />

        <Metric
          icon={Sparkles}
          label="Best Match"
          value={
            topMatch
              ? `${topMatch.roleScore}%`
              : "--"
          }
        />

        <Metric
          icon={Code2}
          label="Skills Found"
          value={
            latestResume?.profile?.skills
              ?.length || 0
          }
        />
      </section>

      {latestResume && (
        <section className="panel">
          <p className="eyebrow">
            Resume Snapshot
          </p>

          <h3>
            {latestResume.originalName}
          </h3>

          <p>
            {
              latestResume.profile
                ?.summary
            }
          </p>

          <div className="tag-row">
            {latestResume.profile?.skills
              ?.slice(0, 10)
              .map((skill) => (
                <span key={skill}>
                  {skill}
                </span>
              ))}
          </div>
        </section>
      )}

      {topMatch && (
        <section className="panel">
          <p className="eyebrow">
            Recommended Role
          </p>

          <h3>
            {topMatch.role?.title}
          </h3>

          <p>
            Match Score:
            {" "}
            {topMatch.roleScore}%
            {" • "}
            {
              topMatch
                .matchedSkills?.length
            }
            {" "}
            skills matched
          </p>

          <div className="tag-row">
            {topMatch.matchedSkills?.map(
              (skill) => (
                <span key={skill}>
                  {skill}
                </span>
              )
            )}
          </div>
        </section>
      )}
    </>
  );
}

function Metric({
  icon: Icon,
  label,
  value
}) {
  return (
    <article className="metric-card">
      <Icon size={20} />

      <span>{label}</span>

      <strong>{value}</strong>
    </article>
  );
}