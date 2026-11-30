import mongoose, { Schema, Document, Model } from "mongoose";

export type AdminRole = "admin" | "super_admin";

export type AdminStatus = "pending" | "approved";

export interface IAdmin extends Document {
  username: string;
  email: string;
  passwordHash: string;
  role: AdminRole;
  status: AdminStatus;
}

const adminSchema = new Schema<IAdmin>(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["admin", "super_admin"], required: true },
    status: { type: String, enum: ["pending", "approved"], default: "pending" },
  },
  { timestamps: true }
);

export const Admin: Model<IAdmin> =
  mongoose.models["Admin"] ?? mongoose.model<IAdmin>("Admin", adminSchema);
