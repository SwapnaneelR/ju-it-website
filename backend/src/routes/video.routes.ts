import { Router, type Request, type Response } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { validateBody, validateObjectId } from "../middleware/validate.middleware";
import * as videoService from "../services/video.service";
import { createVideoSchema, updateVideoSchema } from "../validators/video.validator";

const router = Router();

router.get("/", async (_req: Request, res: Response) => {
  res.json({ success: true, data: await videoService.listVideos() });
});

router.post("/", authenticate, validateBody(createVideoSchema), async (req: Request, res: Response) => {
  res.status(201).json({ success: true, data: await videoService.createVideo(req.body) });
});

router.put(
  "/:id",
  authenticate,
  validateObjectId(),
  validateBody(updateVideoSchema),
  async (req: Request<{ id: string }>, res: Response) => {
    res.json({ success: true, data: await videoService.updateVideo(req.params.id, req.body) });
  },
);

router.delete("/:id", authenticate, validateObjectId(), async (req: Request<{ id: string }>, res: Response) => {
  await videoService.deleteVideo(req.params.id);
  res.json({ success: true });
});

export default router;
