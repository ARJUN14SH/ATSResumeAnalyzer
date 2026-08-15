import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Sparkles,
  BriefcaseBusiness,
  Code2,
  ArrowUpRight
} from "lucide-react";

import { Seo } from "../components/Seo.jsx";
import { useFetch } from "../hooks/useFetch.js";

function AnimatedValue({ value, suffix = "" }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (typeof value !== "number") return;
    let start = 0;
    const end = value;
    const dur = 1200;
    const step = 16;
    const inc = end / (dur / step);
    const t = setInterval(() => {
      start += inc;
      if (start >= end) {
        setDisplay(end);
        clearInterval(t);
      } else {
        setDisplay(Math.round(start));
      }
    }, step);
    return () => clearInterval(t);
  }, [value]);

  return <>{display}{suffix}</>;
}

export default function Dashboard() {
  const { data: matches, error: matchesError } = useFetch(
    "/analysis",
    { results: [] }
  );

  const { data: resumes, error: resumesError } = useFetch(
    "/resumes/me",
    { resumes: [] }
  );

  const [animateScore, setAnimateScore] =
    useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimateScore(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const latestResume =
    resumes.resumes?.[0];

  const topMatch =
    matches.results?.[0];

  const atsScore =
    latestResume?.profile?.atsScore || 0;

  return (
    <>
      <Seo title="Dashboard" />

      {(matchesError || resumesError) && (
        <p className="error" role="alert">
          Dashboard data could not be loaded: {matchesError || resumesError}
        </p>
      )}

      <section className="hero-band">
        <div className="hero-blob" />
        <div className="hero-blob blob-2" />

        <p className="eyebrow hero-eyebrow">
          Dashboard
        </p>

        {latestResume ? (
          <article className="opportunity-card primary">
            <div className="score-ring-lg">
              <div className="score-glow" />
              <div className="score-glow glow-2" />
              <svg
                width="180"
                height="180"
                viewBox="0 0 180 180"
                className="score-ring-chart"
              >
                <defs>
                  <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--accent)" />
                    <stop offset="100%" stopColor="var(--accent-hover)" />
                  </linearGradient>
                </defs>
                <circle
                  cx="90" cy="90" r="76"
                  stroke="var(--surface-3)"
                  strokeWidth="12" fill="none"
                />
                <circle
                  cx="90" cy="90" r="76"
                  stroke="url(#scoreGrad)"
                  strokeWidth="12" fill="none"
                  strokeLinecap="round"
                  strokeDasharray="477"
                  strokeDashoffset={
                    animateScore
                      ? 477 - (477 * atsScore) / 100
                      : 477
                  }
                  className="score-ring-progress"
                />
              </svg>
              <div className="score-overlay">
                <span className="score-label-top">ATS SCORE</span>
                <strong><AnimatedValue value={atsScore} /></strong>
                <span className="score-label">
                  {atsScore >= 80 ? "Strong" : atsScore >= 60 ? "Good" : "Needs Work"}
                </span>
              </div>
            </div>

            <div className="match-info">
              <small>Top Match</small>
              <strong className="match-title">
                {topMatch?.role?.title || "No Analysis Yet"}
              </strong>
              <p className="match-desc">
                {topMatch
                  ? `${topMatch.matchedSkills?.length} skills matched`
                  : "Upload a resume to discover your best-fit roles"}
              </p>
              {latestResume.profile?.targetRoleTitle && (
                <span className="meta">ATS target: {latestResume.profile.targetRoleTitle}</span>
              )}
              {topMatch && (
                <Link to="/matches" className="ghost-link match-link">
                  View Details <ArrowUpRight size={14} />
                </Link>
              )}
            </div>
          </article>
        ) : (
          <article className="opportunity-card opportunity-card-empty">
            <div className="empty-dashboard">
              <div className="empty-icon-wrap">
                <FileText size={48} />
              </div>
              <h3>No Resume Yet</h3>
              <p>Upload your resume to see your ATS score and role matches.</p>
              <Link to="/resume" className="primary-action">Upload Now</Link>
            </div>
          </article>
        )}

        {latestResume && (
          <div className="hero-actions">
            <Link className="primary-action" to="/resume">
              <FileText size={14} /> Upload Resume
            </Link>
            <Link className="ghost-link" to="/matches">
              View Matches
            </Link>
          </div>
        )}
      </section>

      <section className="stats-grid">
        <Metric icon={FileText} label="ATS Score" value={latestResume ? atsScore : null} />
        <Metric icon={BriefcaseBusiness} label="Role Matches" value={matches.results?.length ?? null} />
        <Metric icon={Sparkles} label="Best Match" value={topMatch ? topMatch.roleScore : null} suffix="%" />
        <Metric icon={Code2} label="Skills Found" value={latestResume?.profile?.skills?.length ?? null} />
      </section>

      <div className="two-col-panels">
        {latestResume && (
          <section className="panel">
            <p className="eyebrow">Resume Snapshot</p>
            <h3>{latestResume.originalName}</h3>
            <p>{latestResume.profile?.summary}</p>
            <div className="tag-row">
              {latestResume.profile?.skills?.slice(0, 10).map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </section>
        )}

        {topMatch && (
          <section className="panel">
            <p className="eyebrow">Recommended Role</p>
            <h3>{topMatch.role?.title}</h3>
            <p>Match Score: {topMatch.roleScore}% &bull; {topMatch.matchedSkills?.length} skills matched</p>
            <div className="tag-row">
              {topMatch.matchedSkills?.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

function Metric({ icon: Icon, label, value, suffix = "" }) {
  return (
    <article className="metric-card">
      <Icon size={20} />
      <span>{label}</span>
      <strong>
        {value !== null && value !== undefined
          ? <AnimatedValue value={value} suffix={suffix} />
          : "--"}
      </strong>
    </article>
  );
}
