import test from "node:test";
import assert from "node:assert/strict";
import { buildRoleMatch } from "../src/services/roleMatch.service.js";

test("buildRoleMatch normalizes aliases and deduplicates role requirements", () => {
  const result = buildRoleMatch(
    { skills: ["React", "REST"], tools: ["GitHub"], yearsExperience: 3 },
    {
      requiredSkills: ["React", "REST APIs"],
      tools: ["React", "GitHub", "Docker"],
      seniority: "Mid"
    }
  );

  assert.deepEqual(result.matchedSkills, ["React", "REST APIs", "GitHub"]);
  assert.deepEqual(result.missingSkills, ["Docker"]);
  assert.equal(result.skillScore, 75);
  assert.equal(result.experienceBonus, 10);
  assert.equal(result.roleScore, 85);
});

test("buildRoleMatch does not award a senior experience bonus below five years", () => {
  const result = buildRoleMatch(
    { skills: ["Node.js"], tools: [], yearsExperience: 2 },
    { requiredSkills: ["Node"], tools: [], seniority: "Senior" }
  );

  assert.equal(result.skillScore, 100);
  assert.equal(result.experienceBonus, 0);
  assert.equal(result.roleScore, 100);
});
