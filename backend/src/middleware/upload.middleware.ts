import multer from "multer";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { RequestHandler } from "express";
import { env } from "../config/env";
import { UPLOADS_DIR } from "../utils/file";
import { AppError } from "./error.middleware";

const ALLOWED_MIME_TYPES = new Set(["application/pdf", "image/jpeg", "image/png"]);
const ALLOWED_EXTENSIONS = new Set([".pdf", ".jpg", ".jpeg", ".png"]);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${randomUUID()}${ext}`);
  },
});

const fileFilter: multer.Options["fileFilter"] = (_req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();

  if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
    cb(new AppError(400, `Unsupported file type "${file.mimetype}". Allowed: PDF, JPG, PNG.`));
    return;
  }

  if (!ALLOWED_EXTENSIONS.has(ext)) {
    cb(new AppError(400, `Unsupported extension "${ext}". Allowed: .pdf, .jpg, .jpeg, .png.`));
    return;
  }

  cb(null, true);
};

const upload = multer({
  storage,
  limits: { fileSize: env.MAX_FILE_SIZE_MB * 1024 * 1024 },
  fileFilter,
});

const singleAttachment = upload.single("attachment");

export const uploadNoticeAttachment: RequestHandler = (req, res, next) => {
  singleAttachment(req, res, (err: unknown) => {
    if (!err) {
      next();
      return;
    }

    if (err instanceof AppError) {
      next(err);
      return;
    }

    if (err instanceof multer.MulterError) {
      const message =
        err.code === "LIMIT_FILE_SIZE"
          ? `File too large. Maximum allowed size is ${env.MAX_FILE_SIZE_MB} MB.`
          : err.message;
      next(new AppError(400, message));
      return;
    }

    next(
      new AppError(
        400,
        err instanceof Error ? err.message : "File upload failed.",
      ),
    );
  });
};
