import mongoose, { Schema, Document, Model } from "mongoose";

export type AdminRole = "admin" | "super_admin" | "teacher";
export type AdminStatus = "pending" | "approved";

export interface IAdmin extends Document {
  username: string;
  email: string;
  passwordHash: string;
  role: AdminRole;
  status: AdminStatus;
  createdAt: Date;
  updatedAt: Date;
}

const adminSchema = new Schema<IAdmin>(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ["admin", "super_admin", "teacher"], required: true },
    status: { type: String, enum: ["pending", "approved"], default: "pending" },
  },
  { timestamps: true },
);

adminSchema.set("toJSON", {
  transform: (_doc, ret) => {
    const output = ret as unknown as Record<string, unknown>;
    delete output["passwordHash"];
    return ret;
  },
});

export const Admin: Model<IAdmin> =
  mongoose.models["Admin"] ?? mongoose.model<IAdmin>("Admin", adminSchema);

/**
 * Serialize an admin document (or lean object) without leaking `passwordHash`.
 * Used because `toJSON` transforms are not applied to `.lean()` results.
 */
export function toPublicAdmin(admin: unknown): Record<string, unknown> {
  const maybeDoc = admin as { toObject?: () => unknown };
  const source =
    typeof maybeDoc.toObject === "function" ? maybeDoc.toObject() : admin;

  const safe: Record<string, unknown> = {
    ...(source as Record<string, unknown>),
  };
  delete safe["passwordHash"];
  return safe;
}
