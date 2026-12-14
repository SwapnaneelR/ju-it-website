import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Admin, toPublicAdmin, type AdminRole } from "../models/Admin";
import { env } from "../config/env";
import { AppError } from "../middleware/error.middleware";
import type { LoginInput, RegisterInput } from "../validators/auth.validator";

export interface AuthPayload {
  id: string;
  role: AdminRole;
}

const BCRYPT_ROUNDS = 12;

function isAuthPayload(value: unknown): value is AuthPayload {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate["id"] === "string" &&
    (candidate["role"] === "admin" || candidate["role"] === "super_admin" || candidate["role"] === "teacher")
  );
}

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

export function signToken(payload: AuthPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: "8h" });
}

export function verifyToken(token: string): AuthPayload {
  let decoded: unknown;
  try {
    decoded = jwt.verify(token, env.JWT_SECRET);
  } catch {
    throw new AppError(401, "Invalid or expired token");
  }

  if (!isAuthPayload(decoded)) {
    throw new AppError(401, "Invalid token payload");
  }

  return { id: decoded.id, role: decoded.role };
}

export async function isSetupRequired(): Promise<boolean> {
  return (await Admin.countDocuments()) === 0;
}

export async function registerAdmin(
  input: RegisterInput,
): Promise<{ admin: Record<string, unknown>; isFirst: boolean }> {
  const existing = await Admin.findOne({
    $or: [{ email: input.email.toLowerCase() }, { username: input.username }],
  });
  if (existing) {
    throw new AppError(409, "Email or username already in use");
  }

  const isFirst = (await Admin.countDocuments()) === 0;

  const admin = await Admin.create({
    username: input.username,
    email: input.email,
    passwordHash: await hashPassword(input.password),
    role: isFirst ? "super_admin" : "admin",
    status: isFirst ? "approved" : "pending",
  });

  return { admin: toPublicAdmin(admin), isFirst };
}

export async function loginAdmin(
  input: LoginInput,
): Promise<{ token: string; admin: Record<string, unknown> }> {
  const admin = await Admin.findOne({
    email: input.email.toLowerCase(),
  }).select("+passwordHash");

  if (!admin) {
    throw new AppError(401, "Invalid credentials");
  }

  const valid = await bcrypt.compare(input.password, admin.passwordHash);
  if (!valid) {
    throw new AppError(401, "Invalid credentials");
  }

  if (admin.status === "pending") {
    throw new AppError(403, "Your account is pending super admin approval.");
  }

  const token = signToken({ id: admin._id.toString(), role: admin.role });
  return { token, admin: toPublicAdmin(admin) };
}

export async function getAdminProfile(
  id: string,
): Promise<Record<string, unknown>> {
  const admin = await Admin.findById(id);
  if (!admin) {
    throw new AppError(404, "Admin not found");
  }
  return toPublicAdmin(admin);
}
