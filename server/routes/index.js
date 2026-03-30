import express from "express";
import mongoose from "mongoose";
import authRoutes from "./auth.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.type("text").send("MindMitra API");
});

router.get("/health", (req, res) => {
  res.json({
    status: "ok",
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

router.use("/auth", authRoutes);

// Example protected endpoints (RBAC demo)
router.get("/protected", requireAuth, (req, res) => {
  res.json({ message: `Hello, ${req.user.email}`, role: req.user.role });
});

router.get("/admin/only", requireAuth, requireRole("admin"), (req, res) => {
  res.json({ message: "Welcome, admin." });
});

export default router;

