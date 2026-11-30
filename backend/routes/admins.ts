import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import { Admin } from "../models/Admin";
import { authenticate, requireSuperAdmin } from "../middleware/auth";

const router = Router();

router.use(authenticate, requireSuperAdmin);

// Approved admins
router.get("/", async (_req: Request, res: Response) => {
  const admins = await Admin.find({ status: "approved" }).select("-passwordHash").lean();
  res.json({ admins });
});

// Pending requests
router.get("/pending", async (_req: Request, res: Response) => {
  const admins = await Admin.find({ status: "pending" }).select("-passwordHash").lean();
  res.json({ admins });
});

// Approve a pending admin
router.post("/:id/approve", async (req: Request<{ id: string }>, res: Response) => {
  const admin = await Admin.findByIdAndUpdate(
    req.params.id,
    { status: "approved" },
    { new: true }
  ).select("-passwordHash");

  if (!admin) {
    res.status(404).json({ error: "Admin not found" });
    return;
  }
  res.json({ admin });
});

// Reject (delete) a pending admin
router.delete("/:id/reject", async (req: Request<{ id: string }>, res: Response) => {
  const deleted = await Admin.findByIdAndDelete(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: "Admin not found" });
    return;
  }
  res.json({ message: "Registration rejected and removed" });
});

// Create admin directly (super admin adds without pending flow)
router.post("/", async (req: Request, res: Response) => {
  const { username, email, password, role } = req.body as {
    username?: string;
    email?: string;
    password?: string;
    role?: string;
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

  const passwordHash = await bcrypt.hash(password, 12);
  const admin = await Admin.create({
    username,
    email,
    passwordHash,
    role: role === "super_admin" ? "super_admin" : "admin",
    status: "approved",
  });

  const { passwordHash: _, ...safe } = admin.toObject();
  res.status(201).json({ admin: safe });
});

router.put("/:id", async (req: Request<{ id: string }>, res: Response) => {
  const { username, email, password, role } = req.body as {
    username?: string;
    email?: string;
    password?: string;
    role?: string;
  };

  const updates: Record<string, string> = {};
  if (username) updates["username"] = username;
  if (email) updates["email"] = email.toLowerCase();
  if (role === "admin" || role === "super_admin") updates["role"] = role;
  if (password) updates["passwordHash"] = await bcrypt.hash(password, 12);

  const admin = await Admin.findByIdAndUpdate(req.params.id, updates, { new: true }).select("-passwordHash");
  if (!admin) {
    res.status(404).json({ error: "Admin not found" });
    return;
  }
  res.json({ admin });
});

router.delete("/:id", async (req: Request<{ id: string }>, res: Response) => {
  if (req.params.id === req.admin!.id) {
    res.status(400).json({ error: "Cannot delete your own account" });
    return;
  }
  const deleted = await Admin.findByIdAndDelete(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: "Admin not found" });
    return;
  }
  res.json({ message: "Admin deleted" });
});

export default router;
