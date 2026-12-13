import { Router, type Request, type Response } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { validateBody, validateQuery, validateObjectId } from "../middleware/validate.middleware";
import { createContactSchema, contactQuerySchema } from "../validators/contact.validator";
import type { ContactQueryInput } from "../validators/contact.validator";
import * as contactService from "../services/contact.service";

const router = Router();

router.post(
  "/",
  validateBody(createContactSchema),
  async (req: Request, res: Response) => {
    const data = await contactService.createMessage(req.body);
    res.status(201).json({ success: true, data });
  },
);

router.get(
  "/",
  authenticate,
  validateQuery(contactQuerySchema),
  async (_req: Request, res: Response) => {
    const result = await contactService.listMessages(res.locals["query"] as ContactQueryInput);
    res.json({ success: true, ...result });
  },
);

router.patch(
  "/:id/read",
  authenticate,
  validateObjectId("id"),
  async (req: Request<{ id: string }>, res: Response) => {
    const data = await contactService.markRead(req.params.id);
    res.json({ success: true, data });
  },
);

router.delete(
  "/:id",
  authenticate,
  validateObjectId("id"),
  async (req: Request<{ id: string }>, res: Response) => {
    await contactService.deleteMessage(req.params.id);
    res.json({ success: true, message: "Message deleted." });
  },
);

export default router;
