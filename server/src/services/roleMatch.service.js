function normalize(arr = []) {
  return arr.map((x) =>
    x.toLowerCase().trim()
  );
}

function overlap(a = [], b = []) {
  const setA = new Set(normalize(a));

  return b.filter((x) =>
    setA.has(x.toLowerCase())
  );
}

export function buildRoleMatch(
  profile,
  role
) {
  const candidateSkills = [
    ...(profile.skills || []),
    ...(profile.tools || [])
  ];

  const roleRequirements = [
    ...(role.requiredSkills || []),
    ...(role.tools || [])
  ];

  const matchedSkills = overlap(
    candidateSkills,
    roleRequirements
  );

  const missingSkills =
    roleRequirements.filter(
      (skill) =>
        !matchedSkills.some(
          (m) =>
            m.toLowerCase() ===
            skill.toLowerCase()
        )
    );

  const skillScore =
    roleRequirements.length === 0
      ? 0
      : Math.round(
          (matchedSkills.length /
            roleRequirements.length) *
            100
        );

  let experienceBonus = 0;

  if (
    role.seniority === "Senior" &&
    profile.yearsExperience >= 5
  )
    experienceBonus = 10;

  if (
    role.seniority === "Mid" &&
    profile.yearsExperience >= 2
  )
    experienceBonus = 10;

  if (
    role.seniority === "Junior"
  )
    experienceBonus = 10;

  const roleScore = Math.min(
    100,
    skillScore + experienceBonus
  );

  return {
    roleScore,
    skillScore,
    matchedSkills,
    missingSkills
  };
}