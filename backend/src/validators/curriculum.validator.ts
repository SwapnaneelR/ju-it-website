import { z } from "zod";
import { PROGRAMS } from "../models/Curriculum";
import { DRIVE_ID_PATTERN } from "../utils/attachment";

// "2019-2024", or "2025-current" for one still in force; stored with an en dash.
const years = z
  .string()
  .trim()
  .regex(/^\d{4}\s*[-–]\s*(\d{4}|current)$/i, "Years must look like 2019-2024 or 2025-current.")
  .transform((value) => value.replace(/\s*[-–]\s*/, "–").toLowerCase())
  .refine(
    (value) => value.endsWith("current") || value.slice(0, 4) < value.slice(-4),
    "The end year must be after the start year.",
  );

const fileId = z.string().regex(DRIVE_ID_PATTERN, "Invalid file id.");

export const createCurriculumSchema = z.object({
  program: z.enum(PROGRAMS, "Program must be UG or PG."),
  years,
  syllabusFileId: fileId.optional(),
  curriculumFileId: fileId.optional(),
});

// Only what is sent gets changed; null removes a file.
export const updateCurriculumSchema = z.object({
  years: years.optional(),
  syllabusFileId: fileId.nullable().optional(),
  curriculumFileId: fileId.nullable().optional(),
});

export type CreateCurriculumInput = z.infer<typeof createCurriculumSchema>;
export type UpdateCurriculumInput = z.infer<typeof updateCurriculumSchema>;
