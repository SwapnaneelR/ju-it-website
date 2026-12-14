import express, { type Express } from "express";
import cors from "cors";
import path from "node:path";
import { env } from "./config/env";
import noticeRouter from "./routes/notice.routes";
import authRouter from "./routes/auth.routes";
import adminRouter from "./routes/admin.routes";
import eventRouter from "./routes/event.routes";
import alumniRouter from "./routes/alumni.routes";
import contactRouter from "./routes/contact.routes";
import curriculumRouter from "./routes/curriculum.routes";
import videoRouter from "./routes/video.routes";
import facultyRouter from "./routes/faculty.routes";
import imageRouter from "./routes/images.routes";
import teacherProfileRouter from "./routes/teacherProfile.routes";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware";

export function createApp(): Express {
  const app = express();

  app.use(
    cors({
      origin: env.CORS_ORIGIN,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
      credentials: true,
    }),
  );

  app.use(express.json({ limit: "4mb" }));
  app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

  app.get("/", (_req, res) => {
    res.json({ status: "ok", message: "Backend is running" });
  });

  app.use("/", noticeRouter);
  app.use("/api/auth", authRouter);
  app.use("/api/admins", adminRouter);
  app.use("/api/events", eventRouter);
  app.use("/api/alumni", alumniRouter);
  app.use("/api/contact", contactRouter);
  app.use("/api/curriculum", curriculumRouter);
  app.use("/api/videos", videoRouter);
  app.use("/api/faculty", facultyRouter);
  app.use("/api/images", imageRouter);
  app.use("/api/teacher-profiles", teacherProfileRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
