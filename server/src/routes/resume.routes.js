import { Router } from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { isValidObjectId } from "mongoose";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { uploadResume, uploadRoot } from "../middleware/upload.js";
import { Resume } from "../models/Resume.js";
import { Role } from "../models/Role.js";
import { AnalysisResult } from "../models/AnalysisResult.js";
import { extractResumeText } from "../services/resume.service.js";
import { analyzeResume } from "../services/ai.resume.service.js";

const router = Router();

// GET resumes
router.get("/me", requireAuth, asyncHandler(async (req, res) => {
  const resumes = await Resume.find({ user: req.user._id })
    .populate("targetRole", "title")
    .sort({ createdAt: -1 });
  res.json({ resumes });
}));

// UPLOAD
router.post("/upload", requireAuth, uploadResume.single("resume"), asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "File required" });
  }

  let text;
  try {
    text = await extractResumeText(req.file);
  } catch (error) {
    await fs.unlink(req.file.path).catch(() => {});
    throw error;
  }

  const resume = await Resume.create({
    user: req.user._id,
    originalName: req.file.originalname,
    filePath: req.file.filename,
    mimeType: req.file.mimetype,
    size: req.file.size,
    extractedText: text
  });

  res.status(201).json({ resume });
}));

// ANALYZE (AI CORE)
router.post("/:id/analyze", requireAuth, asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid resume id" });
  }
  const resume = await Resume.findOne({
    _id: req.params.id,
    user: req.user._id
  });

  if (!resume) {
    return res.status(404).json({ message: "Resume not found" });
  }

  if (!req.body.roleId) {
    return res.status(400).json({ message: "Target role is required" });
  }

  if (!isValidObjectId(req.body.roleId)) {
    return res.status(400).json({ message: "Invalid target role id" });
  }

  const role = await Role.findById(req.body.roleId);
  if (!role) {
    return res.status(404).json({ message: "Target role not found" });
  }

  const profile = await analyzeResume(resume.extractedText, role);

  resume.profile = profile;
  resume.targetRole = role._id;
  resume.analysisStatus = "completed";
  resume.analyzedAt = new Date();

  await resume.save();

  await resume.populate("targetRole", "title");
  res.json({ resume });
}));

router.delete("/:id", requireAuth, asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid resume id" });
  }
  const resume = await Resume.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!resume) return res.status(404).json({ message: "Resume not found" });

  await Promise.all([
    AnalysisResult.deleteMany({ user: req.user._id, resume: resume._id }),
    fs.unlink(path.join(uploadRoot, resume.filePath)).catch(() => {})
  ]);

  res.json({ ok: true });
}));

export default router;
