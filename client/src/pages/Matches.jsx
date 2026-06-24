import { useState } from "react";
import { Sparkles } from "lucide-react";

import { api } from "../api.js";
import { Seo } from "../components/Seo.jsx";
import { useFetch } from "../hooks/useFetch.js";

export default function Matches() {
const {
data,
setData,
loading
} = useFetch(
"/analysis",
{ results: [] }
);

const [running, setRunning] =
useState(false);

async function runMatches() {
  console.log("1");

  setRunning(true);

  try {
    console.log("2");

    const result = await api(
      "/analysis/run",
      {
        method: "POST",
        body: JSON.stringify({})
      }
    );

    console.log("3", result);

    setData(result);
  } catch (error) {
    console.log("ERROR");
    console.error(error);
  } finally {
    console.log("4");
    setRunning(false);
  }
}

const totalMatches =
data.results?.length || 0;

const topMatch =
data.results?.[0];

return (
<> <Seo title="AI Role Matches" />

```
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

  {!loading && topMatch && (
    <section
      className="panel"
      style={{
        marginBottom: "1rem"
      }}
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
    className="panel"
    style={{
      marginBottom: "1rem"
    }}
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
      </div>

      <Sparkles size={22} />
    </div>
  </section>

  {loading ? (
    <p>Loading...</p>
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

      <p>
        Seniority: {match.role?.seniority}
      </p>
            <h3>
              {match.role?.title}
            </h3>

            <p>
              Match Score:
              {" "}
              {match.roleScore}%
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
