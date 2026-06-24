import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// update profile only
router.patch("/me", requireAuth, async (req, res) => {
  const allowed = ["name", "headline", "avatarUrl"];

  for (const key of allowed) {
    if (req.body[key] !== undefined) {
      req.user[key] = req.body[key];
    }
  }

  await req.user.save();

  res.json({ user: req.user.toSafeJSON() });
});

export default router;
