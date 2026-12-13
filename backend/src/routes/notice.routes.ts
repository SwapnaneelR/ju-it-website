import { Router, type Request, type Response } from "express";
import type { ZodType } from "zod";
import { authenticate, getAuthPayload } from "../middleware/auth.middleware";
import { validateObjectId, validateQuery } from "../middleware/validate.middleware";
import { AppError } from "../middleware/error.middleware";
import { env } from "../config/env";
import { DRIVE_ID_PATTERN } from "../utils/attachment";
import * as drive from "../services/drive.service";
import {
  createNoticeSchema,
  manageQuerySchema,
  noticeQuerySchema,
  updateNoticeSchema,
  uploadLinkSchema,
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

/** Validate the body, removing the file it refers to if the rest is bad. */
async function parseBody<T>(schema: ZodType<T>, req: Request): Promise<T> {
  const parsed = schema.safeParse(req.body ?? {});
  if (!parsed.success) {
    const fileId: unknown = req.body?.driveFileId;
    if (typeof fileId === "string" && DRIVE_ID_PATTERN.test(fileId)) {
      await noticeService.discardUpload(fileId);
    }
    throw new AppError(
      400,
      parsed.error.issues.map((issue) => issue.message).join("; "),
    );
  }
  return parsed.data;
}

// Step one of an upload: the browser sends the file straight to Drive, then
// posts the notice with the id Drive gave it.
router.post(
  "/attachments/upload-link",
  authenticate,
  async (req: Request, res: Response) => {
    const file = await parseBody(uploadLinkSchema, req);
    if (file.size > env.MAX_FILE_SIZE_MB * 1024 * 1024) {
      throw new AppError(400, `File too large. Maximum allowed size is ${env.MAX_FILE_SIZE_MB} MB.`);
    }
    const uploadUrl = await drive.createUploadSession(file, env.CORS_ORIGIN);
    res.json({ success: true, uploadUrl });
  },
);

router.post(
  "/addnotice",
  authenticate,
  async (req: Request, res: Response) => {
    const input = await parseBody(createNoticeSchema, req);
    const { id } = getAuthPayload(req);
    const data = await noticeService.createNotice(input, id);
    res.status(201).json({ success: true, data });
  },
);

router.put(
  "/notices/:id",
  authenticate,
  validateObjectId(),
  async (req: Request<{ id: string }>, res: Response) => {
    const input = await parseBody(updateNoticeSchema, req as Request);
    const data = await noticeService.updateNotice(req.params.id, input);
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
