import { Router, type Request, type Response } from "express";
import { authenticate, getAuthPayload } from "../middleware/auth.middleware";
import { validateObjectId, validateQuery } from "../middleware/validate.middleware";
import { AppError } from "../middleware/error.middleware";
import { env } from "../config/env";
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
import { parseOrDiscard } from "../services/upload.service";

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

// Step one of an upload: the browser sends the file straight to Drive, then
// posts the notice with the id Drive gave it.
router.post(
  "/attachments/upload-link",
  authenticate,
  async (req: Request, res: Response) => {
    const file = await parseOrDiscard(uploadLinkSchema, req.body, ["driveFileId"]);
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
    const input = await parseOrDiscard(createNoticeSchema, req.body, ["driveFileId"]);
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
    const input = await parseOrDiscard(updateNoticeSchema, req.body, ["driveFileId"]);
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
