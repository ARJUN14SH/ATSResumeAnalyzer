import mongoose from "mongoose";

const roleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true }, // "Frontend Engineer"
    
    description: String,

    requiredSkills: [String], // core skills
    tools: [String], // React, Figma, etc

    seniority: {
      type: String,
      enum: ["Junior", "Mid", "Senior"],
      default: "Mid"
    },

    industry: String
  },
  { timestamps: true }
);

export const Role = mongoose.model("Role", roleSchema);
