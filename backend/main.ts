import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "node:path";
import { connectDB } from "./mongo";
import noticesRouter from "./routes/notices";
import authRouter from "./routes/auth";
import adminsRouter from "./routes/admins";

// Initialise SQLite on startup
import "./db";

const app = express();
const PORT = process.env["PORT"] ?? 5000;

app.use(
  cors({
    origin: process.env["CORS_ORIGIN"] ?? "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);
import { connectDB } from "./db";
import authRouter from "./routes/auth";
import adminsRouter from "./routes/admins";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: process.env.CORS_ORIGIN || "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
}));

app.use(express.json());
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.get("/", (_req, res) => {
  res.json({ status: "ok", message: "Backend is running" });
});

app.use("/", noticesRouter);
app.use("/api/auth", authRouter);
app.use("/api/admins", adminsRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

connectDB().catch((err) => {
  console.warn("MongoDB not connected — admin features unavailable:", (err as Error).message);
});
app.use("/api/auth", authRouter);
app.use("/api/admins", adminsRouter);

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err);
    process.exit(1);
  });
