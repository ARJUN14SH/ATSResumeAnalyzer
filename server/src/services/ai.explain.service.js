import OpenAI from "openai";

function getClient() {
  if (!process.env.OPENAI_API_KEY) return null;
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export async function explainRoleMatch({ profile, role, scores }) {
  const client = getClient();

  if (!client) {
    return {
      explanation:
        `Good match based on skills: ${scores.matchedSkills.join(", ") || "general alignment"}.`,
      recommendations: scores.missingSkills.slice(0, 3)
    };
  }

  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content:
          "Return JSON: explanation (max 35 words) and recommendations (2-4 actionable items)."
      },
      {
        role: "user",
        content: JSON.stringify({ profile, role, scores })
      }
    ]
  });

  return JSON.parse(response.choices[0].message.content);
}