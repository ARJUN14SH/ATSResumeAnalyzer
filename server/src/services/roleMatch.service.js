import { normalizeSkillList } from "./skillExtractor.service.js";

function overlap(candidate = [], requirements = []) {
  const candidateSet = new Set(normalizeSkillList(candidate).map((item) => item.toLowerCase()));
  return normalizeSkillList(requirements).filter((item) => candidateSet.has(item.toLowerCase()));
}

function experienceAlignment(yearsExperience = 0, seniority = "Junior") {
  if (seniority === "Senior") return yearsExperience >= 5 ? 10 : 0;
  if (seniority === "Mid") return yearsExperience >= 2 ? (yearsExperience >= 5 ? 7 : 10) : 0;
  return yearsExperience <= 2 ? 10 : 5;
}

export function buildRoleMatch(profile, role) {
  const candidateSkills = normalizeSkillList([
    ...(profile.skills || []),
    ...(profile.tools || [])
  ]);

  const roleRequirements = normalizeSkillList([
    ...(role.requiredSkills || []),
    ...(role.tools || [])
  ]);

  const matchedSkills = overlap(candidateSkills, roleRequirements);
  const matchedSet = new Set(matchedSkills.map((item) => item.toLowerCase()));
  const missingSkills = roleRequirements.filter((skill) => !matchedSet.has(skill.toLowerCase()));
  const skillScore = roleRequirements.length === 0
    ? 0
    : Math.round((matchedSkills.length / roleRequirements.length) * 100);
  const experienceBonus = experienceAlignment(profile.yearsExperience, role.seniority);
  const roleScore = Math.min(100, skillScore + experienceBonus);

  return {
    roleScore,
    skillScore,
    experienceBonus,
    matchedSkills,
    missingSkills
  };
}
