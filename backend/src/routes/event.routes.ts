import { Router, type Request, type Response } from "express";
import { authenticate, getAuthPayload } from "../middleware/auth.middleware";
import {
  validateBody,
  validateQuery,
  validateObjectId,
} from "../middleware/validate.middleware";
import {
  createEventSchema,
  updateEventSchema,
  eventQuerySchema,
  type EventQueryInput,
} from "../validators/event.validator";
import type { EventCategory } from "../models/Event";
import * as eventService from "../services/event.service";

const router = Router();

function parsedQuery(res: Response): EventQueryInput {
  return res.locals["query"] as EventQueryInput;
}

// Specific sub-routes BEFORE /:id to avoid shadowing
router.get(
  "/departmental",
  validateQuery(eventQuerySchema),
  async (_req: Request, res: Response) => {
    const result = await eventService.listEvents("departmental", parsedQuery(res));
    res.json({ success: true, ...result });
  },
);

router.get(
  "/extramural",
  validateQuery(eventQuerySchema),
  async (_req: Request, res: Response) => {
    const result = await eventService.listEvents("extramural", parsedQuery(res));
    res.json({ success: true, ...result });
  },
);

router.get(
  "/",
  validateQuery(eventQuerySchema),
  async (req: Request, res: Response) => {
    const category = req.query["category"] as EventCategory | undefined;
    const result = await eventService.listEvents(category, parsedQuery(res));
    res.json({ success: true, ...result });
  },
);

router.get(
  "/:id",
  validateObjectId("id"),
  async (req: Request<{ id: string }>, res: Response) => {
    const data = await eventService.getEventById(req.params.id);
    res.json({ success: true, data });
  },
);

router.post(
  "/",
  authenticate,
  validateBody(createEventSchema),
  async (req: Request, res: Response) => {
    const { id } = getAuthPayload(req);
    const data = await eventService.createEvent(req.body, id);
    res.status(201).json({ success: true, data });
  },
);

router.put(
  "/:id",
  authenticate,
  validateObjectId("id"),
  validateBody(updateEventSchema),
  async (req: Request<{ id: string }>, res: Response) => {
    const data = await eventService.updateEvent(req.params.id, req.body);
    res.json({ success: true, data });
  },
);

router.delete(
  "/:id",
  authenticate,
  validateObjectId("id"),
  async (req: Request<{ id: string }>, res: Response) => {
    await eventService.deleteEvent(req.params.id);
    res.json({ success: true, message: "Event deleted." });
  },
);

export default router;
