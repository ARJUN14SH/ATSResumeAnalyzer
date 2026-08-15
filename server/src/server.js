import cors from "cors";
import express from "express";

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import resumeRoutes from "./routes/resume.routes.js";
import rolesRoutes from "./routes/roles.routes.js";
import analysisRoutes from "./routes/analysis.routes.js";

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: process.env.CLIENT_URL || "http://localhost:5173",
      credentials: true
    })
  );

  app.use(express.json({ limit: "2mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      name: "AI Resume Analyzer API"
    });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/resumes", resumeRoutes);
  app.use("/api/roles", rolesRoutes);
  app.use("/api/analysis", analysisRoutes);

  app.use((err, _req, res, _next) => {
    console.error(err);

    res.status(err.status || 500).json({
      message: err.message || "Something went wrong"
    });
  });

  return app;
}
