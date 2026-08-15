import { useState } from "react";
import { Sparkles } from "lucide-react";

import { api } from "../api.js";
import { Seo } from "../components/Seo.jsx";
import { useFetch } from "../hooks/useFetch.js";

export default function Matches() {
const {
data,
setData,
loading,
error
} = useFetch(
"/analysis",
{ results: [] }
);

const [running, setRunning] =
useState(false);
const [runError, setRunError] = useState("");

async function runMatches() {
  setRunning(true);
  setRunError("");

  try {
    const result = await api(
      "/analysis/run",
      {
        method: "POST",
        body: JSON.stringify({})
      }
    );

    setData(result);
  } catch (error) {
    setRunError(error.message);
  } finally {
    setRunning(false);
  }
}

const totalMatches =
data.results?.length || 0;

const topMatch =
data.results?.[0];

return (
  <>
    <Seo title="AI Role Matches" />

    <section className="section-head">
      <div>
        <p className="eyebrow">
          AI Role Matching
        </p>

        <h2>
          Best Roles For Your Resume
        </h2>

        <p>
          Compare your resume against
          available career roles and
          discover where you fit best.
        </p>
      </div>

      <button
        onClick={runMatches}
        disabled={running}
      >
        {running
          ? "Running..."
          : "Run Matching"}
      </button>
    </section>

    {(error || runError) && (
      <p className="error" role="alert">{runError || error}</p>
    )}

    {!loading && topMatch && (
      <section
        className="panel match-highlight"
      >
        <p className="eyebrow">
          Top Recommendation
        </p>

        <h3>
          {topMatch.role?.title}
        </h3>

        <p>
  {topMatch.matchedSkills?.length}
  {" "}skills matched for{" "}
  <strong>
    {topMatch.role?.title}
  </strong>
</p>

        <div className="tag-row">
          <span>
            Match Score:
            {" "}
            {topMatch.roleScore}%
          </span>

          <span>
            Skills Matched:
            {" "}
            {topMatch
              .matchedSkills
              ?.length || 0}
          </span>

          <span>
            Missing:
            {" "}
            {topMatch
              .missingSkills
              ?.length || 0}
          </span>
        </div>
      </section>
    )}

    <section
      className="panel match-summary"
    >
      <div className="card-head">
        <div>
          <h3>
            Match Summary
          </h3>

          <p>
            {totalMatches}
            {" "}
            matched role
            {totalMatches !== 1
              ? "s"
              : ""}
            {" "}
            found.
          </p>
          {data.resume?.originalName && (
            <p>Based on {data.resume.originalName}</p>
          )}
        </div>

        <Sparkles size={22} />
      </div>
    </section>

    {loading ? (
      <p className="empty-state">Loading matches...</p>
    ) : data.results?.length === 0 ? (
      <p className="empty-state">
        No matches yet. Upload your resume and click "Run Matching" to find your best-fit roles.
      </p>
    ) : (
      <div className="card-grid">
        {data.results?.map(
  (match) => (
    <article
      key={match._id}
      className="card"
    >
      <h3>{match.role?.title}</h3>

      <p>
        Match Score: {match.roleScore}%
      </p>

          <div className="tag-row">
            {match.matchedSkills?.map(
              (skill) => (
                <span key={skill}>
                  {skill}
                </span>
              )
            )}
          </div>

          {match.missingSkills
            ?.length > 0 && (
            <>
              <h4>
                Missing Skills
              </h4>

              <div className="tag-row">
                {match.missingSkills.map(
                  (skill) => (
                    <span
                      key={skill}
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </>
          )}
        </article>
      )
    )}
  </div>
    )}
  </>
);
}
