import { useEffect, useState } from "react";
import { api } from "../api.js";
import { Seo } from "../components/Seo.jsx";
import { useFetch } from "../hooks/useFetch.js";

export default function Resume() {
  const { data, setData } = useFetch(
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

  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  async function upload(event) {
    event.preventDefault();

    if (!file) return;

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
        method: "POST"
      }
    );

    setData({
      resumes: [
        analyzed.resume,
        ...data.resumes
      ]
    });

    setMessage(
      "Resume uploaded and analyzed successfully."
    );
  }

  return (
    <>
      <Seo title="Resume Analyzer" />

      <section>
        <form
          className="panel upload-panel"
          onSubmit={upload}
        >
          <p className="eyebrow">
            Resume Analyzer
          </p>

          <h2>Upload Resume</h2>

          <label className="upload-box">
            <input
              type="file"
              accept=".pdf,.txt,.docx"
              onChange={(e) =>
                setFile(e.target.files[0])
              }
              required
              hidden
            />

            <div className="upload-content">
              <div className="upload-icon">
                📄
              </div>

              <h3>Choose Resume</h3>

              <p>
                PDF, DOCX or TXT
              </p>

              {file && (
                <span className="file-name">
                  {file.name}
                </span>
              )}
            </div>
          </label>

          <button className="primary-btn">
            Analyze Resume
          </button>

          {message && (
            <>
              <p className="success">
                {message}
              </p>

              <a
                href="/matches"
                className="primary-action"
              >
                View Matches
              </a>
            </>
          )}
        </form>
      </section>

      <section className="panel">
        <h2>
          Resume Analysis Report
        </h2>

        <p
          style={{
            opacity: 0.7,
            marginBottom: "1rem"
          }}
        >
          AI-powered evaluation of your
          uploaded resumes
        </p>

        <div className="list">
          {data.resumes?.map((resume) => (
            <article
              key={resume._id}
              style={{
                padding: "1.5rem",
                border:
                  "1px solid var(--border)",
                borderRadius: "18px",
                marginBottom: "1rem"
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems: "center",
                  gap: "1rem",
                  marginBottom: "1rem"
                }}
              >
                <div>
                  <h3>
                    {
                      resume.originalName
                    }
                  </h3>

                  <p>
                    {
                      resume.profile
                        ?.summary
                    }
                  </p>
                </div>

                <div
  style={{
    position: "relative",
    width: "150px",
    height: "150px"
  }}
>
  <svg
    width="150"
    height="150"
    style={{
      transform: "rotate(-90deg)"
    }}
  >
    <circle
      cx="75"
      cy="75"
      r="65"
      stroke="rgba(255,255,255,.12)"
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
      style={{
        transition:
          "stroke-dashoffset 1.8s ease"
      }}
    />
  </svg>

  <div
    style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center"
    }}
  >
    <span
      style={{
        opacity: 0.7,
        fontSize: ".8rem"
      }}
    >
      ATS
    </span>

    <strong
      style={{
        fontSize: "2.2rem"
      }}
    >
      {resume.profile?.atsScore || 0}
    </strong>

    <span
      style={{
        fontSize: ".75rem"
      }}
    >
      {(resume.profile?.atsScore || 0) >= 80
        ? "Strong"
        : (resume.profile?.atsScore || 0) >= 60
        ? "Good"
        : "Needs Work"}
    </span>
  </div>
</div>
</div>
<div
  style={{
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(180px,1fr))",
    gap: "1rem",
    marginBottom: "1.5rem"
  }}
>
   <div className="stat-card">

    <h4>Skills</h4>
    <h2>
      {resume.profile?.skills?.length || 0}
    </h2>
  </div>

   <div className="stat-card">

    <h4>Experience</h4>
    <h2>
      {resume.profile?.yearsExperience || 0}
      y
    </h2>
  </div>

  <div className="stat-card">
    <h4>Seniority</h4>
    <h2>
      {resume.profile?.seniority ||
        "Unknown"}
    </h2>
  </div>

  <div className="stat-card">

    <h4>Role Matches</h4>
    <h2>
      {resume.profile?.roles?.length || 0}
    </h2>
  </div>
</div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit,minmax(220px,1fr))",
                  gap: "1rem"
                }}
              >
                <div>
                  <h4>
                    Strengths
                  </h4>

                  <div className="tag-row">
  {(resume.profile?.strengths || []).map(
    (item) => (
      <span
        key={item}
        className="success-tag"
      >
        ✓ {item}
      </span>
    )
  )}
</div>
                </div>

                <div>
                  <h4>
                    Improvement
                    Areas
                  </h4>

                  {(resume
                    .profile
                    ?.gaps || [])
                    .length ? (
                    <div className="tag-row">
  {resume.profile.gaps.map(
    (item) => (
      <span
        key={item}
        className="gap-tag"
      >
        {item}
      </span>
    )
  )}
</div>
                  ) : (
                    <p>
                      No major
                      gaps
                      detected.
                    </p>
                  )}
                </div>

                <div>
                  <h4>
                    Recommendations
                  </h4>

                  {(resume
                    .profile
                    ?.recommendations ||
                    [])
                    .length ? (
                    <div className="tag-row">
  {resume.profile.recommendations.map(
    (item) => (
      <span
        key={item}
        className="tip-tag"
      >
        {item}
      </span>
    )
  )}
</div>
                  ) : (
                    <p>
                      Looking
                      good.
                    </p>
                  )}
                </div>
              </div>

              {resume.profile?.roles?.length > 0 && (
  <>
    <h3
      style={{
        marginTop: "2rem",
        marginBottom: "1rem"
      }}
    >
      🎯 Top Career Paths For You
    </h3>

    <div className="role-banner">
      {resume.profile.roles.map(
        (role) => (
          <div
            key={role}
            className="role-pill-card"
          >
            <div
              style={{
                fontSize: "2rem"
              }}
            >
              🚀
            </div>

            <div>
              <h4>{role}</h4>

              <p>
                Recommended based on
                your profile
              </p>
            </div>
          </div>
        )
      )}
    </div>
  </>
)}

              <div className="tag-row">
                {(
                  resume.profile
                    ?.skills || []
                ).map((skill) => (
                  <span
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}