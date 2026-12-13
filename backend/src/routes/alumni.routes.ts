import { Router, type Request, type Response } from "express";
import { authenticate } from "../middleware/auth.middleware";
import {
  validateBody,
  validateQuery,
  validateObjectId,
} from "../middleware/validate.middleware";
import {
  alumniQuerySchema,
  createAlumniSchema,
  updateAlumniSchema,
  importAlumniSchema,
  type AlumniQueryInput,
} from "../validators/alumni.validator";
import * as alumniService from "../services/alumni.service";
import logger from "../utils/logger";

const router = Router();

router.get(
  "/",
  validateQuery(alumniQuerySchema),
  async (_req: Request, res: Response) => {
    const query = res.locals["query"] as AlumniQueryInput;
    const result = await alumniService.listAlumni(query);
    logger.info("Alumni list", {
      batch: result.batch,
      search: query.search ?? null,
      rows: result.data.length,
      batches: result.batches,
    });
    res.json({ success: true, ...result });
  },
);

// Registered before "/:id" so "import" is not read as an id.
router.post(
  "/import",
  authenticate,
  validateBody(importAlumniSchema),
  async (req: Request, res: Response) => {
    const result = await alumniService.importAlumni(req.body);
    logger.info("Alumni import", {
      mode: req.body.mode,
      rows: req.body.items?.length ?? 0,
      ...result,
    });
    res.json({ success: true, ...result });
  },
);

router.post(
  "/",
  authenticate,
  validateBody(createAlumniSchema),
  async (req: Request, res: Response) => {
    const data = await alumniService.createAlumni(req.body);
    res.status(201).json({ success: true, data });
  },
);

router.put(
  "/:id",
  authenticate,
  validateObjectId("id"),
  validateBody(updateAlumniSchema),
  async (req: Request<{ id: string }>, res: Response) => {
    const data = await alumniService.updateAlumni(req.params.id, req.body);
    res.json({ success: true, data });
  },
);

router.delete(
  "/:id",
  authenticate,
  validateObjectId("id"),
  async (req: Request<{ id: string }>, res: Response) => {
    await alumniService.deleteAlumni(req.params.id);
    res.json({ success: true, message: "Alumni deleted." });
  },
);

export default router;
