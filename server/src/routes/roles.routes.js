import { Router } from "express";
import { Role } from "../models/Role.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";

const router = Router();

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/* -----------------------------
   GET ALL ROLES (WITH SEARCH)
------------------------------*/
router.get("/", async (req, res) => {
  try {
    const search = req.query.search || "";

    const roles = await Role.find(
      search
        ? {
            title: { $regex: escapeRegExp(search), $options: "i" }
          }
        : {}
    ).sort({ createdAt: -1 });

    res.json({ roles });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const role = await Role.findById(req.params.id);
    if (!role) return res.status(404).json({ message: "Role not found" });
    res.json({ role });
  } catch (err) {
    res.status(400).json({ message: "Invalid role id" });
  }
});

/* -----------------------------
   CREATE ROLE (ADMIN ONLY)
------------------------------*/
router.post("/", requireAuth, requireAdmin, async (req, res) => {
  try {
    if (!req.body.title?.trim() || !Array.isArray(req.body.requiredSkills) || !req.body.requiredSkills.length) {
      return res.status(400).json({ message: "Title and at least one required skill are required" });
    }
    const role = await Role.create(req.body);
    res.status(201).json({ role });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* -----------------------------
   DELETE ROLE (ADMIN ONLY)
------------------------------*/
router.delete("/:id", requireAuth, requireAdmin, async (req, res) => {
  try {
    await Role.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
