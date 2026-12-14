import { z } from "zod";
import { FACULTY_CATEGORIES } from "../models/Faculty";

const optionalUrl = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? null : value),
  z.string().trim().url("Must be a valid URL.").nullable().optional(),
);

const relevantLinksSchema = z
  .object({
    ieee_explore: optionalUrl,
    dblp: optionalUrl,
  })
  .optional();

export const facultyQuerySchema = z.object({
  category: z.enum(FACULTY_CATEGORIES).optional(),
});

export const createFacultySchema = z.object({
  name: z.string().trim().min(1, "name is required.").max(200),
  designation: z.string().trim().min(1, "designation is required.").max(200),
  email: z.string().trim().email("email must be valid.").max(200),
  qualification: z.string().trim().min(1, "qualification is required.").max(500),
  category: z.enum(FACULTY_CATEGORIES, { message: "category must be faculty, staff, or ex_faculty." }),
  photo_drive_file_id: z
    .string()
    .trim()
    .regex(/^[\w-]+$/, "Invalid photo file id.")
    .nullable()
    .optional(),
  relevant_links: relevantLinksSchema,
});

export const updateFacultySchema = z
  .object({
    name: z.string().trim().min(1, "name is required.").max(200).optional(),
    designation: z.string().trim().min(1, "designation is required.").max(200).optional(),
    email: z.string().trim().email("email must be valid.").max(200).optional(),
    qualification: z.string().trim().min(1, "qualification is required.").max(500).optional(),
    category: z.enum(FACULTY_CATEGORIES, { message: "category must be faculty, staff, or ex_faculty." }).optional(),
    photo_drive_file_id: z
      .string()
      .trim()
      .regex(/^[\w-]+$/, "Invalid photo file id.")
      .nullable()
      .optional(),
    relevant_links: relevantLinksSchema,
  })
  .strict();

export type FacultyQueryInput = z.infer<typeof facultyQuerySchema>;
export type CreateFacultyInput = z.infer<typeof createFacultySchema>;
export type UpdateFacultyInput = z.infer<typeof updateFacultySchema>;
