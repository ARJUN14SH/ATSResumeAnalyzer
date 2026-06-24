import mongoose from "mongoose";

const preferenceSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    targetRoles: [String],
    locations: [String],
    industries: [String],
    contractTypes: [String],
    workplace: [String],
    seniority: String,
    salaryExpectation: String,
    languages: [String],
    businessModels: [String]
  },
  { timestamps: true }
);

export const Preference = mongoose.model("Preference", preferenceSchema);
