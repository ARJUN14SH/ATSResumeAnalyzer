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

    targetRole: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Role"
    },

    analysisStatus: {
      type: String,
      enum: ["uploaded", "completed", "failed"],
      default: "uploaded"
    },

    profile: {
      name: String,
      email: String,
      summary: String,

      atsScore: Number,
      atsComponents: { type: Object },

      skills: [String],
      tools: [String],
      softSkills: [String],

      industries: [String],

      seniority: String,
      yearsExperience: Number,
      professionalExperience: [String],

      roles: [String],

      strengths: [String],
      gaps: [String],

      recommendations: [String],
      targetRoleTitle: String,
      scoreVersion: String,
      processingMode: { type: String, enum: ["ai", "fallback"] },
      model: String
    },

    analyzedAt: Date
  },
  { timestamps: true }
);

export const Resume = mongoose.model("Resume", resumeSchema);
