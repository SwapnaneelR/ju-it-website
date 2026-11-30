import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import { Admin } from "../models/Admin";
import { signToken, authenticate } from "../middleware/auth";

const router = Router();

router.get("/setup-required", async (_req: Request, res: Response) => {
  const count = await Admin.countDocuments();
  res.json({ required: count === 0 });
});

// Public — first user becomes approved super_admin; all others become pending admins
router.post("/register", async (req: Request, res: Response) => {
  const { username, email, password } = req.body as {
    username?: string;
    email?: string;
    password?: string;
  };

  if (!username || !email || !password) {
    res.status(400).json({ error: "username, email, and password required" });
    return;
  }

  const existing = await Admin.findOne({ $or: [{ email: email.toLowerCase() }, { username }] });
  if (existing) {
    res.status(409).json({ error: "Email or username already in use" });
    return;
  }

  const isFirst = (await Admin.countDocuments()) === 0;
  const passwordHash = await bcrypt.hash(password, 12);

  const admin = await Admin.create({
    username,
    email,
    passwordHash,
    role: isFirst ? "super_admin" : "admin",
    status: isFirst ? "approved" : "pending",
  });

  const { passwordHash: _, ...safe } = admin.toObject();
  res.status(201).json({
    admin: safe,
    message: isFirst
      ? "Super admin account created. You can now log in."
      : "Registration submitted. Awaiting super admin approval.",
  });
});

router.post("/login", async (req: Request, res: Response) => {
  const { email, password } = req.body as { email?: string; password?: string };
  if (!email || !password) {
    res.status(400).json({ error: "email and password required" });
    return;
  }

  const admin = await Admin.findOne({ email: email.toLowerCase() });
  if (!admin) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const valid = await bcrypt.compare(password, admin.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  if (admin.status === "pending") {
    res.status(403).json({ error: "Your account is pending super admin approval." });
    return;
  }

  const token = signToken({ id: admin._id.toString(), role: admin.role });
  const { passwordHash: _, ...safe } = admin.toObject();
  res.json({ token, admin: safe });
});

router.get("/me", authenticate, async (req: Request, res: Response) => {
  const admin = await Admin.findById(req.admin!.id).select("-passwordHash");
  if (!admin) {
    res.status(404).json({ error: "Admin not found" });
    return;
  }
  res.json({ admin });
});

export default router;
