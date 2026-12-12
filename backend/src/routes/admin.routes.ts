import { Router, type Request, type Response } from "express";
import {
  authenticate,
  getAuthPayload,
  requireSuperAdmin,
} from "../middleware/auth.middleware";
import {
  validateBody,
  validateObjectId,
} from "../middleware/validate.middleware";
import {
  createAdminSchema,
  updateAdminSchema,
} from "../validators/admin.validator";
import * as adminService from "../services/admin.service";

const router = Router();

router.use(authenticate, requireSuperAdmin);

router.get("/", async (_req: Request, res: Response) => {
  const admins = await adminService.listAdmins("approved");
  res.json({ admins });
});

router.get("/pending", async (_req: Request, res: Response) => {
  const admins = await adminService.listAdmins("pending");
  res.json({ admins });
});

router.post(
  "/:id/approve",
  validateObjectId(),
  async (req: Request<{ id: string }>, res: Response) => {
    const admin = await adminService.approveAdmin(req.params.id);
    res.json({ admin });
  },
);

router.delete(
  "/:id/reject",
  validateObjectId(),
  async (req: Request<{ id: string }>, res: Response) => {
    await adminService.rejectAdmin(req.params.id);
    res.json({ message: "Registration rejected and removed" });
  },
);

router.post(
  "/",
  validateBody(createAdminSchema),
  async (req: Request, res: Response) => {
    const admin = await adminService.createAdmin(req.body);
    res.status(201).json({ admin });
  },
);

router.put(
  "/:id",
  validateObjectId(),
  validateBody(updateAdminSchema),
  async (req: Request<{ id: string }>, res: Response) => {
    const admin = await adminService.updateAdmin(req.params.id, req.body);
    res.json({ admin });
  },
);

router.delete(
  "/:id",
  validateObjectId(),
  async (req: Request<{ id: string }>, res: Response) => {
    const { id: requesterId } = getAuthPayload(req);
    await adminService.deleteAdmin(req.params.id, requesterId);
    res.json({ message: "Admin deleted" });
  },
);

export default router;
