import { Router, type Request, type Response } from "express";
import { authenticate, getAuthPayload } from "../middleware/auth.middleware";
import { uploadNoticeAttachment } from "../middleware/upload.middleware";
import { validateQuery } from "../middleware/validate.middleware";
import { AppError } from "../middleware/error.middleware";
import { safeDeleteFile } from "../utils/file";
import {
  createNoticeSchema,
  noticeQuerySchema,
  type NoticeQueryInput,
} from "../validators/notice.validator";
import * as noticeService from "../services/notice.service";

const router = Router();

function parsedQuery(res: Response): NoticeQueryInput {
  return res.locals["query"] as NoticeQueryInput;
}

router.get(
  "/notices",
  validateQuery(noticeQuerySchema),
  async (_req: Request, res: Response) => {
    const result = await noticeService.listPublished(parsedQuery(res));
    res.json({ success: true, ...result });
  },
);

router.get(
  "/notices/archive",
  authenticate,
  validateQuery(noticeQuerySchema),
  async (_req: Request, res: Response) => {
    const result = await noticeService.listArchived(parsedQuery(res));
    res.json({ success: true, ...result });
  },
);

router.get(
  "/notices/:id",
  async (req: Request<{ id: string }>, res: Response) => {
    const data = await noticeService.getPublishedById(req.params.id);
    res.json({ success: true, data });
  },
);

router.post(
  "/addnotice",
  authenticate,
  uploadNoticeAttachment,
  async (req: Request, res: Response) => {
    const parsed = createNoticeSchema.safeParse(req.body);
    if (!parsed.success) {
      if (req.file) safeDeleteFile(req.file.filename);
      throw new AppError(
        400,
        parsed.error.issues.map((issue) => issue.message).join("; "),
      );
    }

    const { id } = getAuthPayload(req);
    const data = await noticeService.createNotice(parsed.data, req.file, id);
    res.status(201).json({ success: true, data });
  },
);

export default router;
