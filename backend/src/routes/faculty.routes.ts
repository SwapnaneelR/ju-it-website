import { Router, type Request, type Response } from "express";
import { authenticate, requireSuperAdmin } from "../middleware/auth.middleware";
import {
  validateBody,
  validateQuery,
  validateObjectId,
} from "../middleware/validate.middleware";
import {
  facultyQuerySchema,
  createFacultySchema,
  updateFacultySchema,
  type FacultyQueryInput,
} from "../validators/faculty.validator";
import * as facultyService from "../services/faculty.service";
import { parseOrDiscard } from "../services/upload.service";
import logger from "../utils/logger";

const router = Router();

router.get(
  "/",
  validateQuery(facultyQuerySchema),
  async (_req: Request, res: Response) => {
    const query = res.locals["query"] as FacultyQueryInput;
    const data = await facultyService.listFaculty(query);
    logger.info("Faculty list", { category: query.category ?? "all", rows: data.length });
    res.json({ success: true, data });
  },
);

router.get(
  "/:id",
  validateObjectId("id"),
  async (req: Request<{ id: string }>, res: Response) => {
    const data = await facultyService.getFaculty(req.params.id);
    res.json({ success: true, data });
  },
);

router.post(
  "/",
  authenticate,
  requireSuperAdmin,
  async (req: Request, res: Response) => {
    const input = await parseOrDiscard(createFacultySchema, req.body, ["photo_drive_file_id"]);
    const data = await facultyService.createFaculty(input);
    logger.info("Faculty created", { id: (data as { id: string }).id, name: input.name });
    res.status(201).json({ success: true, data });
  },
);

router.put(
  "/:id",
  authenticate,
  requireSuperAdmin,
  validateObjectId("id"),
  async (req: Request<{ id: string }>, res: Response) => {
    const input = await parseOrDiscard(updateFacultySchema, req.body, ["photo_drive_file_id"]);
    const data = await facultyService.updateFaculty(req.params.id, input);
    logger.info("Faculty updated", { id: req.params.id });
    res.json({ success: true, data });
  },
);

router.delete(
  "/:id",
  authenticate,
  requireSuperAdmin,
  validateObjectId("id"),
  async (req: Request<{ id: string }>, res: Response) => {
    await facultyService.deleteFaculty(req.params.id);
    logger.info("Faculty deleted", { id: req.params.id });
    res.json({ success: true, message: "Faculty member deleted." });
  },
);

export default router;
