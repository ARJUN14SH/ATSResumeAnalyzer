import OpenAI from "openai";
import { generateFallbackProfile } from "./atsFallback.service.js";

function getClient() {
  if (!process.env.OPENAI_API_KEY) return null;
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
}

function calculateATS(profile) {
  let score = 20;

  score += Math.min(
    (profile.skills?.length || 0) * 5,
    35
  );

  score += Math.min(
    (profile.tools?.length || 0) * 3,
    15
  );

  score += Math.min(
    (profile.yearsExperience || 0) * 4,
    20
  );

  score += Math.min(
    (profile.roles?.length || 0) * 5,
    15
  );

  score = Math.min(score, 100);

  return score;
}

export async function analyzeResume(text) {
  const client = getClient();

  if (!client) {
    return generateFallbackProfile(text);
  }

  try {
    const response =
      await client.chat.completions.create({
        model:
          process.env.OPENAI_MODEL ||
          "gpt-4.1-mini",

        response_format: {
          type: "json_object"
        },

        messages: [
          {
            role: "system",
            content: `
Analyze the resume and return JSON with:

summary
skills
tools
industries
seniority
yearsExperience
roles
strengths
gaps
recommendations

roles should contain top 3 suitable career roles.

DO NOT return atsScore.
`
          },
          {
            role: "user",
            content: text.slice(0, 12000)
          }
        ]
      });

    const profile = JSON.parse(
      response.choices[0].message.content
    );

    profile.atsScore =
      calculateATS(profile);

    return profile;
  } catch (err) {
    console.log(err);

    return generateFallbackProfile(text);
  }
}