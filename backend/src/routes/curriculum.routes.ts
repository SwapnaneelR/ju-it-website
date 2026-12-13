import { Router, type Request, type Response } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { validateObjectId } from "../middleware/validate.middleware";
import * as curriculumService from "../services/curriculum.service";
import { parseOrDiscard } from "../services/upload.service";
import {
  createCurriculumSchema,
  updateCurriculumSchema,
} from "../validators/curriculum.validator";

const router = Router();
const FILE_KEYS = ["syllabusFileId", "curriculumFileId"];

router.get("/", async (_req: Request, res: Response) => {
  res.json({ success: true, data: await curriculumService.listCurriculum() });
});

router.post("/", authenticate, async (req: Request, res: Response) => {
  const input = await parseOrDiscard(createCurriculumSchema, req.body, FILE_KEYS);
  res.status(201).json({ success: true, data: await curriculumService.createCurriculum(input) });
});

router.put("/:id", authenticate, validateObjectId(), async (req: Request<{ id: string }>, res: Response) => {
  const input = await parseOrDiscard(updateCurriculumSchema, req.body, FILE_KEYS);
  res.json({ success: true, data: await curriculumService.updateCurriculum(req.params.id, input) });
});

router.delete("/:id", authenticate, validateObjectId(), async (req: Request<{ id: string }>, res: Response) => {
  await curriculumService.deleteCurriculum(req.params.id);
  res.json({ success: true });
});

export default router;
