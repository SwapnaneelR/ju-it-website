import { Router, type Request, type Response } from "express";
import { authenticate, getAuthPayload } from "../middleware/auth.middleware";
import { validateBody } from "../middleware/validate.middleware";
import { loginSchema, registerSchema } from "../validators/auth.validator";
import * as authService from "../services/auth.service";

const router = Router();

router.get("/setup-required", async (_req: Request, res: Response) => {
  const required = await authService.isSetupRequired();
  res.json({ required });
});

router.post(
  "/register",
  validateBody(registerSchema),
  async (req: Request, res: Response) => {
    const { admin, isFirst } = await authService.registerAdmin(req.body);
    res.status(201).json({
      admin,
      message: isFirst
        ? "Super admin account created. You can now log in."
        : "Registration submitted. Awaiting super admin approval.",
    });
  },
);

router.post(
  "/login",
  validateBody(loginSchema),
  async (req: Request, res: Response) => {
    const result = await authService.loginAdmin(req.body);
    res.json(result);
  },
);

router.get(
  "/me",
  authenticate,
  async (req: Request, res: Response) => {
    const { id } = getAuthPayload(req);
    const admin = await authService.getAdminProfile(id);
    res.json({ admin });
  },
);

export default router;
