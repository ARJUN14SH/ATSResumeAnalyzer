import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { uploadResume } from "../middleware/upload.js";
import { Resume } from "../models/Resume.js";
import { extractResumeText } from "../services/resume.service.js";
import { analyzeResume } from "../services/ai.resume.service.js";

const router = Router();

// GET resumes
router.get("/me", requireAuth, async (req, res) => {
  const resumes = await Resume.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ resumes });
});

// UPLOAD
router.post("/upload", requireAuth, uploadResume.single("resume"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "File required" });
  }

  const text = await extractResumeText(req.file);

  const resume = await Resume.create({
    user: req.user._id,
    originalName: req.file.originalname,
    filePath: req.file.filename,
    mimeType: req.file.mimetype,
    size: req.file.size,
    extractedText: text
  });

  res.status(201).json({ resume });
});

// ANALYZE (AI CORE)
router.post("/:id/analyze", requireAuth, async (req, res) => {
  const resume = await Resume.findOne({
    _id: req.params.id,
    user: req.user._id
  });

  if (!resume) {
    return res.status(404).json({ message: "Resume not found" });
  }

const profile = await analyzeResume(resume.extractedText);

  resume.profile = profile;
  resume.analyzedAt = new Date();

  await resume.save();

  res.json({ resume });
});

export default router;