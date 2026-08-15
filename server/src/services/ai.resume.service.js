import OpenAI from "openai";
import { calculateATS, normalizeProfileSkills } from "./atsScore.service.js";
import { generateFallbackProfile } from "./atsFallback.service.js";

function getClient() {
  if (!process.env.OPENAI_API_KEY) return null;
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

function asStringArray(value) {
  return Array.isArray(value) ? value.map(String).map((item) => item.trim()).filter(Boolean) : [];
}

function validateProfile(value) {
  if (!value || typeof value !== "object") throw new Error("AI returned an invalid profile");
  return normalizeProfileSkills({
    summary: typeof value.summary === "string" ? value.summary : "Resume profile extracted by AI.",
    skills: asStringArray(value.skills),
    tools: asStringArray(value.tools),
    softSkills: asStringArray(value.softSkills),
    industries: asStringArray(value.industries),
    roles: asStringArray(value.roles).slice(0, 3),
    professionalExperience: asStringArray(value.professionalExperience),
    seniority: ["Junior", "Mid", "Senior"].includes(value.seniority) ? value.seniority : "Junior",
    yearsExperience: Math.max(0, Number(value.yearsExperience) || 0),
    strengths: asStringArray(value.strengths),
    gaps: asStringArray(value.gaps),
    recommendations: asStringArray(value.recommendations)
  });
}

function finalizeProfile(profile, text, role, processingMode, model) {
  const normalized = normalizeProfileSkills(profile);
  const score = calculateATS({ profile: normalized, text, role });

  return {
    ...normalized,
    atsScore: score.total,
    atsComponents: score.components,
    targetRoleTitle: score.targetRole.title,
    scoreVersion: score.scoreVersion,
    processingMode,
    model,
    strengths: [...new Set([...(normalized.strengths || []), ...score.strengths])].slice(0, 10),
    gaps: score.gaps,
    recommendations: [...new Set([...(normalized.recommendations || []), ...score.recommendations])].slice(0, 10)
  };
}

export async function analyzeResume(text, role) {
  if (!role) throw new Error("A target role is required for ATS analysis");
  const client = getClient();

  if (!client) {
    return finalizeProfile(generateFallbackProfile(text), text, role, "fallback", "local-v1");
  }

  try {
    const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";
    const response = await client.chat.completions.create({
      model,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `Extract a factual resume profile as JSON. Return exactly these fields:
summary (string), skills (string array), tools (string array), softSkills (string array),
industries (string array), seniority (Junior, Mid, or Senior), yearsExperience (number),
professionalExperience (job-title string array), roles (top 3 suitable role-title string array),
strengths (string array), gaps (string array), recommendations (string array).
Do not invent information. Do not calculate an ATS score. The target role is ${role.title}.`
        },
        { role: "user", content: text.slice(0, 12000) }
      ]
    });

    const parsed = JSON.parse(response.choices[0].message.content);
    return finalizeProfile(validateProfile(parsed), text, role, "ai", model);
  } catch (error) {
    console.error("AI resume analysis failed; using fallback:", error.message);
    return finalizeProfile(generateFallbackProfile(text), text, role, "fallback", "local-v1");
  }
}
