import { Router, type Request, type Response } from "express";
import type { ZodType } from "zod";
import { authenticate, getAuthPayload } from "../middleware/auth.middleware";
import { uploadNoticeAttachment } from "../middleware/upload.middleware";
import { validateObjectId, validateQuery } from "../middleware/validate.middleware";
import { AppError } from "../middleware/error.middleware";
import { safeDeleteFile } from "../utils/file";
import {
  createNoticeSchema,
  manageQuerySchema,
  noticeQuerySchema,
  updateNoticeSchema,
  type ManageQueryInput,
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

// Must stay above "/notices/:id", or "manage" is read as an id.
router.get(
  "/notices/manage",
  authenticate,
  validateQuery(manageQuerySchema),
  async (_req: Request, res: Response) => {
    const result = await noticeService.listForAdmin(
      res.locals["query"] as ManageQueryInput,
    );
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

/** Validate multipart fields, removing the uploaded file if they are bad. */
function parseUpload<T>(schema: ZodType<T>, req: Request): T {
  const parsed = schema.safeParse(req.body ?? {});
  if (!parsed.success) {
    if (req.file) safeDeleteFile(req.file.filename);
    throw new AppError(
      400,
      parsed.error.issues.map((issue) => issue.message).join("; "),
    );
  }
  return parsed.data;
}

router.post(
  "/addnotice",
  authenticate,
  uploadNoticeAttachment,
  async (req: Request, res: Response) => {
    const input = parseUpload(createNoticeSchema, req);
    const { id } = getAuthPayload(req);
    const data = await noticeService.createNotice(input, req.file, id);
    res.status(201).json({ success: true, data });
  },
);

router.put(
  "/notices/:id",
  authenticate,
  validateObjectId(),
  uploadNoticeAttachment,
  async (req: Request<{ id: string }>, res: Response) => {
    const input = parseUpload(updateNoticeSchema, req as Request);
    const data = await noticeService.updateNotice(req.params.id, input, req.file);
    res.json({ success: true, data });
  },
);

router.delete(
  "/notices/:id",
  authenticate,
  validateObjectId(),
  async (req: Request<{ id: string }>, res: Response) => {
    await noticeService.deleteNotice(req.params.id);
    res.json({ success: true });
  },
);

export default router;
