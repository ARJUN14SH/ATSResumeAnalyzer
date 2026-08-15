import test from "node:test";
import assert from "node:assert/strict";
import { calculateATS } from "../src/services/atsScore.service.js";

test("calculateATS returns an explainable role-specific component score", () => {
  const text = `maya@example.com
SKILLS
React, JavaScript and Figma
EXPERIENCE
- Improved page speed by 30% for 100 users
EDUCATION
Bachelor of Technology
PROJECTS
Portfolio application`;

  const result = calculateATS({
    text,
    profile: { skills: ["React", "JavaScript"], tools: ["Figma"], yearsExperience: 3 },
    role: {
      _id: "role-1",
      title: "Frontend Engineer",
      requiredSkills: ["React", "TypeScript"],
      tools: ["Figma", "Git"],
      seniority: "Mid"
    }
  });

  assert.equal(result.components.requiredSkills.score, 20);
  assert.equal(result.components.tools.score, 8);
  assert.equal(result.components.experience.score, 15);
  assert.equal(result.components.sections.score, 15);
  assert.equal(result.components.achievements.score, 2);
  assert.deepEqual(result.gaps, ["TypeScript", "Git"]);
  assert.equal(result.scoreVersion, "2.0");
  assert.equal(result.total, Object.values(result.components).reduce((sum, item) => sum + item.score, 0));
});
