import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Check,
  FileText,
  Rocket,
  Upload
} from "lucide-react";
import { api } from "../api.js";
import { Seo } from "../components/Seo.jsx";
import { useFetch } from "../hooks/useFetch.js";

function formatDate(date) {
  if (!date) return "";
  return new Date(date).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric"
    }
  );
}

function findWeakest(components) {
  if (!components) return null;
  let weakest = null;
  let lowestPct = 100;

  for (const [key, comp] of Object.entries(components)) {
    if (key === "base" || comp.max === 0) continue;
    const pct = (comp.score / comp.max) * 100;
    if (pct < lowestPct) {
      lowestPct = pct;
      weakest = { key, ...comp, pct };
    }
  }
  return weakest;
}

function formatComponentLabel(value) {
  return value
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/^./, (letter) => letter.toUpperCase());
}

const WEAKEST_TIPS = {
  requiredSkills:
    "Add evidence for the required skills that are missing from the target role.",
  tools:
    "Mention relevant tools in project or experience bullet points.",
  experience:
    "Clarify dates, responsibilities, and impact for your professional experience.",
  sections:
    "Add clear headings for the resume sections that are missing.",
  achievements:
    "Add measurable outcomes such as percentages, scale, time saved, or users served.",
  formatting:
    "Use clear headings, concise bullets, and ATS-readable formatting."
};

export default function Resume() {
  const { data, setData } = useFetch(
    "/resumes/me",
    { resumes: [] }
  );
  const { data: roleData, loading: rolesLoading, error: rolesError } = useFetch(
    "/roles",
    { roles: [] }
  );

  const [animateScore, setAnimateScore] =
    useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimateScore(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [selectedRoleId, setSelectedRoleId] = useState("");

  useEffect(() => {
    if (!selectedRoleId && roleData.roles?.length) {
      setSelectedRoleId(roleData.roles[0]._id);
    }
  }, [roleData.roles, selectedRoleId]);

  async function upload(event) {
    event.preventDefault();
    if (!file || !selectedRoleId) return;

    setSubmitting(true);
    setMessage("");
    setError("");

    try {
      const body = new FormData();
      body.append("resume", file);

      const result = await api(
        "/resumes/upload",
        {
          method: "POST",
          body
        }
      );

      const analyzed = await api(
        `/resumes/${result.resume._id}/analyze`,
        {
          method: "POST",
          body: JSON.stringify({ roleId: selectedRoleId })
        }
      );

      setData({
        resumes: [
          analyzed.resume,
          ...data.resumes
        ]
      });

      await api("/analysis/run", {
        method: "POST",
        body: JSON.stringify({ resumeId: analyzed.resume._id })
      });

      setMessage(
        "Resume analyzed and role matches generated successfully."
      );
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Seo title="Resume Analyzer" />

      <section>
        <form
          className="panel upload-panel"
          onSubmit={upload}
        >
          <p className="eyebrow">Resume Analyzer</p>
          <h2>Upload Resume</h2>

          <label>
            Target role
            <select
              value={selectedRoleId}
              onChange={(event) => setSelectedRoleId(event.target.value)}
              disabled={rolesLoading || submitting}
              required
            >
              <option value="">Select a target role</option>
              {roleData.roles?.map((role) => (
                <option key={role._id} value={role._id}>
                  {role.title} - {role.seniority}
                </option>
              ))}
            </select>
          </label>

          <label className="upload-box">
            <input
              type="file"
              accept=".pdf,.txt"
              onChange={(e) =>
                setFile(e.target.files[0])
              }
              required
              hidden
            />
            <div className="upload-content">
              <div className="upload-icon">
                <Upload size={32} />
              </div>
              <h3>Choose Resume</h3>
              <p>PDF or TXT, up to 5 MB</p>
              {file && (
                <span className="file-name">
                  {file.name}
                </span>
              )}
            </div>
          </label>

          <button className="primary-btn" disabled={submitting || rolesLoading || !selectedRoleId}>
            {submitting ? "Analyzing Resume..." : "Analyze Resume"}
          </button>

          {rolesError && <p className="error" role="alert">Unable to load target roles: {rolesError}</p>}
          {error && <p className="error" role="alert">{error}</p>}

          {message && (
            <>
              <p className="success">{message}</p>
              <Link
                to="/matches"
                className="primary-action"
              >
                View Matches
              </Link>
            </>
          )}
        </form>
      </section>

      <section className="panel">
        <h2>Resume Analysis Report</h2>
        <p className="section-description">
          AI-powered evaluation of your uploaded resumes
        </p>

        <div className="list">
          {data.resumes?.map((resume, index) => (
            <article
              key={resume._id}
              className="resume-card"
            >
              <div className="resume-header">
                <div>
                  <h3>
                    {resume.originalName}
                    {index === 0 && (
                      <span className="latest-badge">
                        Latest
                      </span>
                    )}
                  </h3>
                  <p className="upload-date">
                    {formatDate(resume.createdAt)}
                  </p>
                  <p>{resume.profile?.summary}</p>
                  {resume.profile?.targetRoleTitle && (
                    <div className="tag-row analysis-meta">
                      <span>Target: {resume.profile.targetRoleTitle}</span>
                      <span>Score v{resume.profile.scoreVersion || "1.0"}</span>
                      <span>{resume.profile.processingMode === "ai" ? "AI extraction" : "Local fallback"}</span>
                      {resume.profile.model && <span>{resume.profile.model}</span>}
                    </div>
                  )}
                </div>

                <div className="score-ring">
                  <svg
                    width="150"
                    height="150"
                    className="score-ring-chart"
                  >
                    <circle
                      cx="75"
                      cy="75"
                      r="65"
                      stroke="var(--surface-3)"
                      strokeWidth="10"
                      fill="none"
                    />
                    <circle
                      cx="75"
                      cy="75"
                      r="65"
                      stroke="var(--accent)"
                      strokeWidth="10"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray="408"
                      strokeDashoffset={
                        animateScore
                          ? 408 -
                            (408 *
                              (resume.profile?.atsScore || 0)) /
                              100
                          : 408
                      }
                      className="score-ring-progress"
                    />
                  </svg>
                  <div className="score-ring-content">
                    <span className="score-ring-kicker">
                      ATS
                    </span>
                    <strong>
                      {resume.profile?.atsScore || 0}
                    </strong>
                    <span className="score-ring-status">
                      {(resume.profile?.atsScore || 0) >= 80
                        ? "Strong"
                        : (resume.profile?.atsScore || 0) >= 60
                        ? "Good"
                        : "Needs Work"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="stats-grid-2">
                <div className="stat-card">
                  <h4>Skills</h4>
                  <h2>
                    {resume.profile?.skills?.length || 0}
                  </h2>
                </div>
                <div className="stat-card">
                  <h4>Career Paths</h4>
                  <h2>
                    {resume.profile?.roles?.length || 0}
                  </h2>
                </div>
              </div>

              {resume.profile?.atsComponents && (
                <div className="ats-breakdown">
                  <h4>ATS Score Breakdown</h4>
                  {Object.entries(
                    resume.profile.atsComponents
                  ).map(([key, comp]) => {
                    const pct =
                      comp.max > 0
                        ? (comp.score / comp.max) * 100
                        : 0;

                    const tone =
                      pct >= 80 ? "strong" : pct >= 50 ? "medium" : "weak";

                    return (
                      <div key={key} className="breakdown-row">
                        <span className="breakdown-label">
                          {formatComponentLabel(key)}
                        </span>
                        <div className="breakdown-track">
                          <div
                            className={`breakdown-fill ${tone}`}
                            style={{
                              width: `${pct}%`
                            }}
                          />
                        </div>
                        <span className="breakdown-value">
                          {comp.score}/{comp.max}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {(() => {
                const weakest = findWeakest(
                  resume.profile?.atsComponents
                );
                if (!weakest) return null;

                const label = formatComponentLabel(weakest.key);

                const tip =
                  WEAKEST_TIPS[weakest.key] ||
                  "Improving this area could boost your ATS score.";

                return (
                  <div className="weakest-banner">
                    Your weakest area is{" "}
                    <strong>
                      {label} ({weakest.score}/{weakest.max})
                    </strong>
                    . {tip}
                  </div>
                );
              })()}

              <div className="section-grid-3">
                <div>
                  <h4>Strengths</h4>
                  <div className="tag-row">
                    {(resume.profile?.strengths || []).map(
                      (item) => (
                        <span
                          key={item}
                          className="success-tag"
                        >
                          <Check size={12} />
                          {item}
                        </span>
                      )
                    )}
                  </div>
                </div>
                <div>
                  <h4>Improvement Areas</h4>
                  {(resume.profile?.gaps || []).length ? (
                    <div className="tag-row">
                      {resume.profile.gaps.map((item) => (
                        <span key={item} className="gap-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p>No major gaps detected.</p>
                  )}
                </div>
                <div>
                  <h4>Recommendations</h4>
                  {(resume.profile?.recommendations || []).length ? (
                    <div className="tag-row">
                      {resume.profile.recommendations.map(
                        (item) => (
                          <span key={item} className="tip-tag">
                            {item}
                          </span>
                        )
                      )}
                    </div>
                  ) : (
                    <p>Looking good.</p>
                  )}
                </div>
              </div>

              {resume.profile?.roles?.length > 0 && (
                <>
                  <h3 className="career-heading">
                    Top Career Paths For You
                  </h3>
                  <div className="role-banner">
                    {resume.profile.roles.map((role) => (
                      <div
                        key={role}
                        className="role-pill-card"
                      >
                        <div className="role-icon">
                          <Rocket size={28} />
                        </div>
                        <div>
                          <h4>{role}</h4>
                          <p>
                            Recommended based on your profile
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              <div className="tag-row">
                {(resume.profile?.skills || []).map(
                  (skill) => (
                    <span key={skill}>{skill}</span>
                  )
                )}
              </div>

              {resume.profile?.softSkills?.length > 0 && (
                <>
                  <h4 className="career-heading">Soft Skills</h4>
                  <div className="tag-row">
                    {resume.profile.softSkills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
