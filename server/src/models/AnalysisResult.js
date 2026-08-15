import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    resume: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      required: true
    },

    role: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Role",
      required: true,
      index: true
    },

    roleScore: { type: Number, required: true },
    skillScore: { type: Number, required: true },
    experienceBonus: { type: Number, default: 0 },

    matchedSkills: [{ type: String }],
    missingSkills: [{ type: String }],

    explanation: String,

    recommendations: [{ type: String }]
  },
  { timestamps: true }
);

analysisSchema.index({ user: 1, resume: 1, role: 1 }, { unique: true });

export const AnalysisResult = mongoose.model(
  "AnalysisResult",
  analysisSchema
);
