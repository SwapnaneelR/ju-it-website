import express from "express";
import cors from "cors";
import path from "node:path";
import noticesRouter from "./routes/notices";

// Initialise database on startup (runs CREATE TABLE IF NOT EXISTS)
import "./db";

const app = express();
const PORT = process.env["PORT"] ?? 3001;

// ── CORS ──────────────────────────────────────────────────────────────────────
// Allow the frontend origin. Override with FRONTEND_URL in production.
const allowedOrigin = process.env["FRONTEND_URL"] ?? "http://localhost:3000";

app.use(
  cors({
    origin: allowedOrigin,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "x-api-key", "Authorization"],
  }),
);

// ── Body parsing ──────────────────────────────────────────────────────────────
app.use(express.json());

// ── Static file serving ───────────────────────────────────────────────────────
// Uploaded attachments are served at /uploads/notices/<filename>
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// ── Routes ────────────────────────────────────────────────────────────────────
app.get("/", (_req, res) => {
  res.json({ status: "ok", message: "Backend is running" });
});

app.use("/", noticesRouter);

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
