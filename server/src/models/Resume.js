import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    originalName: { type: String, required: true },
    filePath: { type: String, required: true },

    mimeType: String,
    size: Number,

    extractedText: String,

    profile: {
      name: String,
      email: String,
      summary: String,

      atsScore: Number,

      skills: [String],
      tools: [String],

      industries: [String],

      seniority: String,
      yearsExperience: Number,

      roles: [String],

      strengths: [String],
      gaps: [String],

      recommendations: [String]
    },

    analyzedAt: Date
  },
  { timestamps: true }
);

export const Resume = mongoose.model("Resume", resumeSchema);