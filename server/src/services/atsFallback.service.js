import { extractSkills, extractSoftSkills, extractTools } from "./skillExtractor.service.js";

function extractYearsExperience(text = "") {
  const direct = text.match(/(?:over\s+)?(\d+)\+?\s*(?:years?|yrs?)\s*(?:of\s+)?experience/i);
  if (direct) return Number.parseInt(direct[1], 10);

  const now = new Date();
  const ranges = [];
  const rangePattern = /(19\d{2}|20\d{2})\s*(?:-|–|—|to)\s*(present|current|now|19\d{2}|20\d{2})/gi;
  let match;

  while ((match = rangePattern.exec(text)) !== null) {
    const start = Number.parseInt(match[1], 10);
    const end = /present|current|now/i.test(match[2])
      ? now.getFullYear()
      : Number.parseInt(match[2], 10);
    if (end >= start && end - start <= 50) ranges.push([start, end]);
  }

  if (!ranges.length) return 0;

  ranges.sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const range of ranges) {
    const previous = merged[merged.length - 1];
    if (!previous || range[0] > previous[1]) merged.push([...range]);
    else previous[1] = Math.max(previous[1], range[1]);
  }

  return merged.reduce((years, [start, end]) => years + Math.max(1, end - start), 0);
}

function detectProfessionalExperience(text = "") {
  const patterns = [
    /software\s+engineer/i,
    /web\s+developer/i,
    /full.?stack\s+developer/i,
    /front.?end\s+developer/i,
    /back.?end\s+developer/i,
    /\w+\s+intern(?:ship)?/i,
    /research\s+assistant/i,
    /open.?source\s+contributor/i,
    /\w+\s+engineer\b/i,
    /\w+\s+developer\b/i
  ];

  return [...new Set(patterns.map((pattern) => text.match(pattern)?.[0]).filter(Boolean))];
}

export function generateFallbackProfile(text = "") {
  const skills = extractSkills(text);
  const tools = extractTools(text);
  const softSkills = extractSoftSkills(text);
  const yearsExperience = extractYearsExperience(text);
  const professionalExperience = detectProfessionalExperience(text);
  const seniority = yearsExperience >= 5 ? "Senior" : yearsExperience >= 2 ? "Mid" : "Junior";
  const roles = [];

  if (skills.includes("React") || skills.includes("JavaScript")) roles.push("Frontend Developer");
  if (skills.includes("Node.js") || skills.includes("Express")) roles.push("Backend Developer");
  if (skills.includes("MongoDB") && skills.includes("Node.js")) roles.push("Full Stack Developer");
  if (skills.includes("Python") || skills.includes("Machine Learning")) roles.push("AI Engineer");

  return {
    summary: "Resume analyzed using the local extraction engine.",
    professionalExperience,
    skills,
    tools,
    softSkills,
    industries: [],
    seniority,
    yearsExperience,
    roles,
    strengths: skills.slice(0, 5),
    gaps: [],
    recommendations: []
  };
}
