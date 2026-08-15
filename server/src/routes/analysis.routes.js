import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

import { Resume } from "../models/Resume.js";
import { Role } from "../models/Role.js";
import { AnalysisResult } from "../models/AnalysisResult.js";

import { buildRoleMatch } from "../services/roleMatch.service.js";

const router = Router();

async function selectResume(userId, resumeId) {
  if (resumeId) return Resume.findOne({ _id: resumeId, user: userId }).catch(() => null);
  return Resume.findOne({ user: userId, analyzedAt: { $ne: null } }).sort({ analyzedAt: -1 });
}

router.post("/run", requireAuth, asyncHandler(async (req, res) => {
  const resume = await selectResume(req.user._id, req.body.resumeId);

  if (!resume?.profile) {
    return res.status(400).json({
      message: "Analyze resume first"
    });
  }

  const roles = await Role.find();

  const results = await Promise.all(roles.map(async (role) => {
    const match = buildRoleMatch(
      resume.profile,
      role
    );

    const saved =
      await AnalysisResult.findOneAndUpdate(
        {
          user: req.user._id,
          resume: resume._id,
          role: role._id
        },
        {
          user: req.user._id,
          resume: resume._id,

          role: role._id,

          roleScore: match.roleScore,
          skillScore: match.skillScore,
          experienceBonus: match.experienceBonus,

          matchedSkills:
            match.matchedSkills,

          missingSkills:
            match.missingSkills,

          explanation:
            `${match.matchedSkills.length} skills matched for ${role.title}`,

          recommendations:
            match.missingSkills.map(
              (skill) =>
                `Learn ${skill}`
            )
        },
        {
          upsert: true,
          new: true
        }
      );

    await saved.populate("role");
    return saved;
  }));

  results.sort(
    (a, b) => b.roleScore - a.roleScore
  );

  res.json({ results, resume: { id: resume._id, originalName: resume.originalName } });
}));

router.get("/", requireAuth, asyncHandler(async (req, res) => {
  const resume = await selectResume(req.user._id, req.query.resumeId);

  if (!resume) return res.json({ results: [], resume: null });

  const results =
    await AnalysisResult.find({
      user: req.user._id,
      resume: resume._id
    })
      .populate("role")
      .sort({
        roleScore: -1
      });

  res.json({ results, resume: { id: resume._id, originalName: resume.originalName } });
}));

export default router;
