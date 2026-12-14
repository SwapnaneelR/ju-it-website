import { Router, type Request, type Response, type NextFunction } from "express";
import multer from "multer";
import { authenticate } from "../middleware/auth.middleware";
import { AppError } from "../middleware/error.middleware";
import { uploadImage, isAllowedImageType } from "../services/blob.service";
import logger from "../utils/logger";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

const router = Router();

router.post(
  "/upload",
  authenticate,
  (req: Request, res: Response, next: NextFunction) => {
    upload.single("file")(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        return next(new AppError(400, err.code === "LIMIT_FILE_SIZE" ? "File too large. Maximum 10 MB." : err.message));
      }
      if (err) return next(new AppError(400, String(err)));
      next();
    });
  },
  async (req: Request, res: Response) => {
    if (!req.file) throw new AppError(400, "No file provided.");
    if (!isAllowedImageType(req.file.mimetype)) {
      throw new AppError(400, "Only JPEG, PNG, or WebP images are allowed.");
    }
    const url = await uploadImage(req.file.buffer, req.file.originalname, req.file.mimetype);
    logger.info("Image uploaded to blob", { filename: req.file.originalname, url });
    res.json({ success: true, url });
  },
);

export default router;
