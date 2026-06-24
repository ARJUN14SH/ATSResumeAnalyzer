import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { Preference } from "../models/Preference.js";

const router = Router();

// GET
router.get("/me", requireAuth, async (req, res) => {
  const pref = await Preference.findOne({ user: req.user._id });
  res.json({ preference: pref });
});

// UPDATE
router.put("/me", requireAuth, async (req, res) => {
  const preference = await Preference.findOneAndUpdate(
    { user: req.user._id },
    { ...req.body, user: req.user._id },
    { upsert: true, new: true }
  );

  res.json({ preference });
});

export default router;
