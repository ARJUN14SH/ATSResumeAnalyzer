import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";

import { Resume } from "../models/Resume.js";
import { Role } from "../models/Role.js";
import { AnalysisResult } from "../models/AnalysisResult.js";

import { buildRoleMatch } from "../services/roleMatch.service.js";

const router = Router();

router.post("/run", requireAuth, async (req, res) => {
  const resume =
    (req.body.resumeId &&
      await Resume.findOne({
        _id: req.body.resumeId,
        user: req.user._id
      })) ||
    await Resume.findOne({
      user: req.user._id,
      analyzedAt: { $ne: null }
    }).sort({ analyzedAt: -1 });

  if (!resume?.profile) {
    return res.status(400).json({
      message: "Analyze resume first"
    });
  }

  const roles = await Role.find();

  const results = [];

  for (const role of roles) {
    const match = buildRoleMatch(
      resume.profile,
      role
    );

    const saved =
      await AnalysisResult.findOneAndUpdate(
        {
          user: req.user._id,
          role: role._id
        },
        {
          user: req.user._id,
          resume: resume._id,

          role: role._id,

          roleScore: match.roleScore,
          skillScore: match.skillScore,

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

results.push(saved);
  }

  results.sort(
    (a, b) => b.roleScore - a.roleScore
  );

  res.json({ results });
});

router.get("/", requireAuth, async (req, res) => {
  const results =
    await AnalysisResult.find({
      user: req.user._id
    })
      .populate("role")
      .sort({
        roleScore: -1
      });

  res.json({ results });
});

export default router;