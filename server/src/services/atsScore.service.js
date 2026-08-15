import { canonicalizeSkill, normalizeSkillList } from "./skillExtractor.service.js";

const SECTION_PATTERNS = {
  contact: /[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:\+?\d[\d\s().-]{7,}\d)/i,
  experience: /\b(experience|employment|work history|internship)\b/i,
  education: /\b(education|academic|university|college|bachelor|master|degree)\b/i,
  skills: /\b(skills|technologies|technical skills|competencies)\b/i,
  projects: /\b(projects?|portfolio|open source)\b/i
};

function overlap(candidate = [], requirements = []) {
  const candidateSet = new Set(normalizeSkillList(candidate).map((item) => item.toLowerCase()));
  const normalizedRequirements = normalizeSkillList(requirements);
  return normalizedRequirements.filter((item) => candidateSet.has(item.toLowerCase()));
}

function componentFromCoverage(candidate, requirements, max) {
  const uniqueRequirements = normalizeSkillList(requirements);
  const matched = overlap(candidate, uniqueRequirements);
  const ratio = uniqueRequirements.length ? matched.length / uniqueRequirements.length : 0;
  return {
    score: Math.round(ratio * max),
    max,
    matched,
    missing: uniqueRequirements.filter((item) => !matched.includes(item))
  };
}

function scoreExperience(yearsExperience = 0, seniority = "Junior") {
  const requiredYears = seniority === "Senior" ? 5 : seniority === "Mid" ? 2 : 0;
  if (yearsExperience >= requiredYears) return { score: 15, max: 15, requiredYears };
  if (yearsExperience >= Math.max(0, requiredYears - 1)) return { score: 8, max: 15, requiredYears };
  return { score: 0, max: 15, requiredYears };
}

function scoreSections(text = "") {
  const detected = Object.entries(SECTION_PATTERNS)
    .filter(([, pattern]) => pattern.test(text))
    .map(([name]) => name);
  const missing = Object.keys(SECTION_PATTERNS).filter((name) => !detected.includes(name));
  return { score: detected.length * 3, max: 15, detected, missing };
}

function scoreAchievements(text = "") {
  const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
  const metricPattern = /(?:\b\d+(?:\.\d+)?%|[$€£]\s?\d|\b\d+[kKmM+]\b|\b\d+\s*(?:users?|customers?|clients?|projects?|hours?|days?|months?)\b)/;
  const actionPattern = /\b(increased|reduced|improved|grew|saved|delivered|built|optimized|led|managed|generated|achieved)\b/i;
  const evidence = lines.filter((line) => metricPattern.test(line) && actionPattern.test(line)).slice(0, 5);
  return { score: evidence.length * 2, max: 10, evidence };
}

function scoreFormatting(text = "") {
  const checks = {
    readableLength: text.length >= 300,
    reasonableLength: text.length <= 20000,
    hasLineBreaks: text.includes("\n"),
    hasBullets: /(^|\n)\s*(?:[-•*]|\d+[.)])\s+/m.test(text),
    noSymbolNoise: (text.match(/[^\w\s.,:;@+%()/#&'-]/g) || []).length < Math.max(20, text.length * 0.02)
  };
  return { score: Object.values(checks).filter(Boolean).length, max: 5, checks };
}

export function calculateATS({ profile, text, role }) {
  const requiredSkills = componentFromCoverage(profile.skills, role.requiredSkills, 40);
  const tools = componentFromCoverage(profile.tools, role.tools, 15);
  const experience = scoreExperience(profile.yearsExperience, role.seniority);
  const sections = scoreSections(text);
  const achievements = scoreAchievements(text);
  const formatting = scoreFormatting(text);

  const components = { requiredSkills, tools, experience, sections, achievements, formatting };
  const total = Object.values(components).reduce((sum, component) => sum + component.score, 0);
  const gaps = [...new Set([...requiredSkills.missing, ...tools.missing])];
  const strengths = [...new Set([...requiredSkills.matched, ...tools.matched])];
  const recommendations = [];

  if (gaps.length) recommendations.push(`Add evidence for missing role keywords: ${gaps.slice(0, 6).join(", ")}.`);
  if (sections.missing.length) recommendations.push(`Add or clarify these resume sections: ${sections.missing.join(", ")}.`);
  if (experience.score < experience.max) recommendations.push(`Show experience aligned with the ${role.seniority} level (${experience.requiredYears}+ years expected).`);
  if (achievements.score < 6) recommendations.push("Add measurable outcomes to experience and project bullet points.");
  if (formatting.score < formatting.max) recommendations.push("Use clear headings, concise bullets, and ATS-readable text formatting.");

  return {
    total,
    components,
    strengths,
    gaps,
    recommendations,
    targetRole: { id: role._id, title: role.title },
    scoreVersion: "2.0"
  };
}

export function normalizeProfileSkills(profile = {}) {
  return {
    ...profile,
    skills: normalizeSkillList(profile.skills),
    tools: normalizeSkillList(profile.tools),
    softSkills: normalizeSkillList(profile.softSkills?.map(canonicalizeSkill) || [])
  };
}
