import { Admin, toPublicAdmin, type AdminStatus } from "../models/Admin";
import { AppError } from "../middleware/error.middleware";
import { hashPassword } from "./auth.service";
import type {
  CreateAdminInput,
  UpdateAdminInput,
} from "../validators/admin.validator";

export async function listAdmins(
  status: AdminStatus,
): Promise<Record<string, unknown>[]> {
  const admins = await Admin.find({ status }).lean();
  return admins.map((admin) => toPublicAdmin(admin));
}

export async function approveAdmin(
  id: string,
): Promise<Record<string, unknown>> {
  const admin = await Admin.findByIdAndUpdate(
    id,
    { status: "approved" },
    { returnDocument: "after" },
  );

  if (!admin) {
    throw new AppError(404, "Admin not found");
  }
  return toPublicAdmin(admin);
}

export async function rejectAdmin(id: string): Promise<void> {
  const deleted = await Admin.findByIdAndDelete(id);
  if (!deleted) {
    throw new AppError(404, "Admin not found");
  }
}

export async function createAdmin(
  input: CreateAdminInput,
): Promise<Record<string, unknown>> {
  const existing = await Admin.findOne({
    $or: [{ email: input.email.toLowerCase() }, { username: input.username }],
  });
  if (existing) {
    throw new AppError(409, "Email or username already in use");
  }

  const admin = await Admin.create({
    username: input.username,
    email: input.email,
    passwordHash: await hashPassword(input.password),
    role: input.role === "super_admin" ? "super_admin" : "admin",
    status: "approved",
  });

  return toPublicAdmin(admin);
}

export async function updateAdmin(
  id: string,
  input: UpdateAdminInput,
): Promise<Record<string, unknown>> {
  const conflictFilters: Record<string, unknown>[] = [];
  if (input.email) conflictFilters.push({ email: input.email.toLowerCase() });
  if (input.username) conflictFilters.push({ username: input.username });

  if (conflictFilters.length > 0) {
    const conflict = await Admin.findOne({
      $or: conflictFilters,
      _id: { $ne: id },
    });
    if (conflict) {
      throw new AppError(409, "Email or username already in use");
    }
  }

  const updates: Record<string, unknown> = {};
  if (input.username) updates["username"] = input.username;
  if (input.email) updates["email"] = input.email.toLowerCase();
  if (input.role) updates["role"] = input.role;
  if (input.password) updates["passwordHash"] = await hashPassword(input.password);

  const admin = await Admin.findByIdAndUpdate(id, updates, {
    returnDocument: "after",
    runValidators: true,
  });

  if (!admin) {
    throw new AppError(404, "Admin not found");
  }
  return toPublicAdmin(admin);
}

export async function deleteAdmin(
  id: string,
  requesterId: string,
): Promise<void> {
  if (id === requesterId) {
    throw new AppError(400, "Cannot delete your own account");
  }

  const deleted = await Admin.findByIdAndDelete(id);
  if (!deleted) {
    throw new AppError(404, "Admin not found");
  }
}
