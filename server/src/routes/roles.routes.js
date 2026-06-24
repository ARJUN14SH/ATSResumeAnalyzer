import { Router } from "express";
import { Role } from "../models/Role.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

/* -----------------------------
   GET ALL ROLES (WITH SEARCH)
------------------------------*/
router.get("/", async (req, res) => {
  try {
    const search = req.query.search || "";

    const roles = await Role.find(
      search
        ? {
            title: { $regex: search, $options: "i" }
          }
        : {}
    ).sort({ createdAt: -1 });

    res.json({ roles });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* -----------------------------
   CREATE ROLE (ADMIN ONLY)
------------------------------*/
router.post("/", requireAuth, async (req, res) => {
  try {
    const role = await Role.create(req.body);
    res.status(201).json({ role });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* -----------------------------
   DELETE ROLE (ADMIN ONLY)
------------------------------*/
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    await Role.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;