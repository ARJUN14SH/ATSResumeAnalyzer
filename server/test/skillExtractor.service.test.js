import test from "node:test";
import assert from "node:assert/strict";
import { extractSkills, normalizeSkillList } from "../src/services/skillExtractor.service.js";

test("extractSkills uses aliases without matching Git inside GitHub", () => {
  const skills = extractSkills("Built a NodeJS API and published it on GitHub.");
  assert.ok(skills.includes("Node.js"));
  assert.ok(skills.includes("GitHub"));
  assert.ok(!skills.includes("Git"));
});

test("normalizeSkillList canonicalizes and deduplicates aliases", () => {
  assert.deepEqual(normalizeSkillList(["REST", "REST APIs", "node", "Node.js"]), ["REST APIs", "Node.js"]);
});
