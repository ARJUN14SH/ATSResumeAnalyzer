const SKILL_CATALOG = [
  { label: "React", aliases: ["react", "react.js", "reactjs"] },
  { label: "Node.js", aliases: ["node", "node.js", "nodejs", "node js"] },
  { label: "Express", aliases: ["express", "express.js", "expressjs"] },
  { label: "MongoDB", aliases: ["mongodb", "mongo db"] },
  { label: "TypeScript", aliases: ["typescript"] },
  { label: "JavaScript", aliases: ["javascript", "ecmascript"] },
  { label: "Python", aliases: ["python"] },
  { label: "SQL", aliases: ["sql"] },
  { label: "AWS", aliases: ["aws", "amazon web services"] },
  { label: "Docker", aliases: ["docker"] },
  { label: "Figma", aliases: ["figma"] },
  { label: "Git", aliases: ["git"] },
  { label: "GitHub", aliases: ["github"] },
  { label: "REST APIs", aliases: ["rest", "rest api", "rest apis", "restful api", "restful services"] },
  { label: "GraphQL", aliases: ["graphql"] },
  { label: "Machine Learning", aliases: ["machine learning", "ml"] },
  { label: "OpenAI API", aliases: ["openai", "openai api"] },
  { label: "Tailwind CSS", aliases: ["tailwind", "tailwindcss", "tailwind css"] },
  { label: "C++", aliases: ["c++", "cpp"] },
  { label: "HTML", aliases: ["html", "html5"] },
  { label: "CSS", aliases: ["css", "css3"] },
  { label: "Redux", aliases: ["redux", "redux toolkit"] },
  { label: "Next.js", aliases: ["next.js", "nextjs", "next js"] },
  { label: "Vite", aliases: ["vite"] },
  { label: "Webpack", aliases: ["webpack"] },
  { label: "Axios", aliases: ["axios"] },
  { label: "Redis", aliases: ["redis"] },
  { label: "Postman", aliases: ["postman"] },
  { label: "System Design", aliases: ["system design"] },
  { label: "Authentication", aliases: ["authentication", "oauth", "jwt"] },
  { label: "Caching", aliases: ["caching", "cache"] },
  { label: "Prompt Engineering", aliases: ["prompt engineering"] },
  { label: "LangChain", aliases: ["langchain"] },
  { label: "Vercel", aliases: ["vercel"] },
  { label: "Statistics", aliases: ["statistics", "statistical analysis"] },
  { label: "Excel", aliases: ["excel", "microsoft excel"] },
  { label: "Data Analysis", aliases: ["data analysis", "data analytics"] },
  { label: "Visualization", aliases: ["visualization", "data visualization"] },
  { label: "Pandas", aliases: ["pandas"] },
  { label: "NumPy", aliases: ["numpy"] },
  { label: "Power BI", aliases: ["power bi", "powerbi"] },
  { label: "Tableau", aliases: ["tableau"] },
  { label: "Jupyter Notebook", aliases: ["jupyter", "jupyter notebook"] },
  { label: "Problem Solving", aliases: ["problem solving", "problem-solving"] },
  { label: "Product Thinking", aliases: ["product thinking"] },
  { label: "UI/UX", aliases: ["ui/ux", "ui ux", "user experience"] }
];

const SOFT_SKILL_CATALOG = [
  { label: "Communication", aliases: ["communication", "communicator"] },
  { label: "Leadership", aliases: ["leadership", "led a team", "team lead"] },
  { label: "Collaboration", aliases: ["collaboration", "collaborative", "cross-functional"] },
  { label: "Mentoring", aliases: ["mentoring", "mentored", "coaching"] },
  { label: "Adaptability", aliases: ["adaptability", "adaptable"] }
];

const TOOL_LABELS = new Set([
  "AWS", "Docker", "Figma", "Git", "GitHub", "MongoDB", "Postman", "Redis",
  "Vite", "Webpack", "Axios", "Vercel", "Excel", "Pandas", "NumPy", "Power BI",
  "Tableau", "Jupyter Notebook"
]);

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasAlias(text, alias) {
  const escaped = escapeRegExp(alias).replace(/\s+/g, "\\s+");
  return new RegExp(`(^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`, "i").test(text);
}

function findCatalogEntry(value, catalog = SKILL_CATALOG) {
  const normalized = String(value || "").trim().toLowerCase();
  return catalog.find(({ label, aliases }) =>
    label.toLowerCase() === normalized || aliases.some((alias) => alias.toLowerCase() === normalized)
  );
}

export function canonicalizeSkill(value) {
  return findCatalogEntry(value)?.label || String(value || "").trim();
}

export function normalizeSkillList(values = []) {
  return [...new Set(values.map(canonicalizeSkill).filter(Boolean))];
}

export function extractSkills(text = "") {
  return SKILL_CATALOG
    .filter(({ aliases }) => aliases.some((alias) => hasAlias(text, alias)))
    .map(({ label }) => label);
}

export function extractSoftSkills(text = "") {
  return SOFT_SKILL_CATALOG
    .filter(({ aliases }) => aliases.some((alias) => hasAlias(text, alias)))
    .map(({ label }) => label);
}

export function extractTools(text = "") {
  return extractSkills(text).filter((skill) => TOOL_LABELS.has(skill));
}
