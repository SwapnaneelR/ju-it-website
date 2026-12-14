import { z } from "zod";

const roleSchema = z.enum(["admin", "super_admin", "teacher"]);

export const createAdminSchema = z.object({
  username: z.string().trim().min(1, "username is required"),
  email: z.string().trim().email("invalid email address"),
  password: z.string().min(6, "password must be at least 6 characters"),
  role: roleSchema.optional(),
});

export const updateAdminSchema = z.object({
  username: z.string().trim().min(1).optional(),
  email: z.string().trim().email("invalid email address").optional(),
  password: z.string().min(6, "password must be at least 6 characters").optional(),
  role: roleSchema.optional(),
});

export type CreateAdminInput = z.infer<typeof createAdminSchema>;
export type UpdateAdminInput = z.infer<typeof updateAdminSchema>;
