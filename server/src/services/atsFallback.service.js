import { extractSkills } from "./skillExtractor.service.js";

export function generateFallbackProfile(
  text
) {
  const skills = extractSkills(text);

  const yearsMatch = text.match(
    /(\d+)\+?\s+years?/i
  );

  const yearsExperience = Number(
    yearsMatch?.[1] || 0
  );

  const seniority =
    yearsExperience >= 5
      ? "Senior"
      : yearsExperience >= 2
      ? "Mid"
      : "Junior";

  const roles = [];

  if (
    skills.includes("React") ||
    skills.includes("JavaScript")
  ) {
    roles.push(
      "Frontend Developer"
    );
  }

  if (
    skills.includes("Node.js") ||
    skills.includes("Express")
  ) {
    roles.push(
      "Backend Developer"
    );
  }

  if (
    skills.includes("MongoDB") &&
    skills.includes("Node.js")
  ) {
    roles.push(
      "Full Stack Developer"
    );
  }

  if (
    skills.includes("Python") ||
    skills.includes(
      "Machine Learning"
    )
  ) {
    roles.push(
      "AI Engineer"
    );
  }

  let atsScore = 25;

  atsScore += skills.length * 4;
  atsScore += yearsExperience * 3;

  atsScore = Math.min(
    atsScore,
    95
  );

  const importantSkills = [
    "Docker",
    "AWS",
    "TypeScript",
    "Leadership"
  ];

  const gaps =
    importantSkills.filter(
      (s) =>
        !skills.includes(s)
    );

  return {
    summary:
      "Resume analyzed using local ATS engine.",

    atsScore,

    skills,

    tools: skills,

    industries: [],

    seniority,

    yearsExperience,

    roles,

    strengths:
      skills.slice(0, 5),

    gaps,

    recommendations: [
      "Add measurable achievements.",
      "Include project impact metrics.",
      "Improve ATS keyword coverage."
    ]
  };
}