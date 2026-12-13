import { z } from "zod";
import { PROGRAMS } from "../models/Curriculum";
import { DRIVE_ID_PATTERN } from "../utils/attachment";

// "2019-2024" or "2019–2024"; stored with an en dash.
const years = z
  .string()
  .trim()
  .regex(/^\d{4}\s*[-–]\s*\d{4}$/, "Years must look like 2019-2024.")
  .transform((value) => value.replace(/\s*[-–]\s*/, "–"))
  .refine((value) => value.slice(0, 4) < value.slice(-4), "The end year must be after the start year.");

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
