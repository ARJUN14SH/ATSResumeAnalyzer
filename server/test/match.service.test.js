import test from "node:test";
import assert from "node:assert/strict";
import { scoreJob } from "../src/services/match.service.js";

test("scoreJob rewards skill and preference overlap", () => {
  const score = scoreJob(
    { skills: ["React", "JavaScript"], tools: ["Figma"] },
    { targetRoles: ["Frontend"], locations: ["Remote"], workplace: ["Remote"], industries: ["Artificial Intelligence"], seniority: "Mid" },
    {
      title: "Frontend Engineer",
      requiredSkills: ["React", "JavaScript", "OpenAI"],
      tools: ["Figma"],
      location: "Remote",
      workplace: "Remote",
      industry: "Artificial Intelligence",
      seniority: "Mid"
    }
  );

  assert.equal(score.matchedSkills.length, 3);
  assert.equal(score.missingSkills.length, 1);
  assert.ok(score.matchScore > 80);
});
