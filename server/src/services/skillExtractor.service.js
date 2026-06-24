const SKILL_DICTIONARY = [
  "React",
  "Node",
  "Node.js",
  "Express",
  "MongoDB",
  "TypeScript",
  "JavaScript",
  "Python",
  "SQL",
  "AWS",
  "Docker",
  "Figma",
  "Git",
  "GitHub",
  "REST",
  "GraphQL",
  "Machine Learning",
  "OpenAI",
  "Tailwind CSS",
  "C++"
];

export function extractSkills(text = "") {
  const lower = text.toLowerCase();

  const skills = SKILL_DICTIONARY.filter((skill) =>
    lower.includes(skill.toLowerCase())
  );

  return [...new Set(skills)];
}