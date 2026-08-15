import dotenv from "dotenv";
dotenv.config();

import { connectDb, disconnectDb } from "./lib/db.js";

// MODELS
import { User } from "./models/User.js";
import { Role } from "./models/Role.js";
import { Resume } from "./models/Resume.js";
import { AnalysisResult } from "./models/AnalysisResult.js";


// ================= CONNECT =================
await connectDb();

// ================= CLEAN =================
await Promise.all([
  User.deleteMany({}),
  Role.deleteMany({}),
  Resume.deleteMany({}),
  AnalysisResult.deleteMany({})
]);

// ================= USERS =================
const adminPassword = await User.hashPassword("AdminPass123!");
const candidatePassword = await User.hashPassword("Candidate123!");

const [admin, maya] = await User.create([
  {
    name: "Admin",
    email: "admin@rocketmatch.ai",
    passwordHash: adminPassword,
    role: "admin"
  },
  {
    name: "Maya Patel",
    email: "maya@example.com",
    passwordHash: candidatePassword,
    role: "candidate"
  }
]);

// ================= ROLES (CORE MATCHING LAYER) =================
await Role.create([
  {
    title: "Frontend Engineer",
    requiredSkills: [
      "React",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
      "REST APIs",
      "Redux",
      "Git"
    ],
    tools: [
      "React",
      "Vite",
      "Next.js",
      "TailwindCSS",
      "Figma",
      "Git",
      "Webpack",
      "Axios"
    ],
    seniority: "Mid"
  },

  {
    title: "Backend Engineer",
    requiredSkills: [
      "Node.js",
      "Express",
      "MongoDB",
      "SQL",
      "REST APIs",
      "System Design",
      "Authentication",
      "Caching"
    ],
    tools: [
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "Docker",
      "AWS",
      "Postman",
      "Git"
    ],
    seniority: "Senior"
  },

  {
    title: "AI Product Engineer",
    requiredSkills: [
      "React",
      "OpenAI API",
      "Prompt Engineering",
      "APIs",
      "Product Thinking",
      "UI/UX",
      "JavaScript",
      "Problem Solving"
    ],
    tools: [
      "OpenAI API",
      "React",
      "LangChain",
      "Node.js",
      "Figma",
      "Vercel",
      "Git",
      "Postman"
    ],
    seniority: "Mid"
  },

  {
    title: "Data Analyst",
    requiredSkills: [
      "SQL",
      "Python",
      "Statistics",
      "Excel",
      "Data Analysis",
      "Visualization",
      "Problem Solving",
      "Analytics"
    ],
    tools: [
      "Python",
      "Pandas",
      "NumPy",
      "SQL",
      "Excel",
      "Power BI",
      "Tableau",
      "Jupyter Notebook"
    ],
    seniority: "Junior"
  }
]);



// ================= DONE =================
console.log("✅ CLEAN SEED COMPLETE");
console.log("Admin:", admin.email);
console.log("Maya:", maya.email);

await disconnectDb();
