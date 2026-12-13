import { z } from "zod";

export const createContactSchema = z.object({
  name: z.string().trim().min(1, "Name is required."),
  email: z.string().trim().email("Valid email required."),
  subject: z.string().trim().min(1, "Subject is required."),
  message: z.string().trim().min(10, "Message must be at least 10 characters."),
});

export const contactQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  read: z.enum(["true", "false"]).optional(),
});

export type CreateContactInput = z.infer<typeof createContactSchema>;
export type ContactQueryInput = z.infer<typeof contactQuerySchema>;
