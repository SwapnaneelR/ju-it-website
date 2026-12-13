import { z } from "zod";
import { MIN_ALUMNI_BATCH } from "../models/Alumni";

const batchField = z.coerce
  .number()
  .int()
  .min(MIN_ALUMNI_BATCH, `batch must be ${MIN_ALUMNI_BATCH} or later.`)
  .max(2100, "batch is out of range.");

const optionalUrl = z.preprocess(
  (value) =>
    typeof value === "string" && value.trim() === "" ? null : value,
  z.string().trim().url("linkedin_url must be a valid URL.").nullable().optional(),
);

const companyField = z
  .string()
  .trim()
  .max(200, "company is too long.")
  .nullable()
  .optional();

export const alumniQuerySchema = z.object({
  batch: batchField.optional(),
  search: z.string().trim().optional(),
});

export const createAlumniSchema = z.object({
  name: z.string().trim().min(1, "name is required.").max(150),
  company: companyField,
  linkedin_url: optionalUrl,
  batch: batchField,
});

export const updateAlumniSchema = z
  .object({
    name: z.string().trim().min(1, "name is required.").max(150).optional(),
    company: companyField,
    linkedin_url: optionalUrl,
    batch: batchField.optional(),
  })
  .strict();

const importItemSchema = z.object({
  name: z.string().trim().min(1, "name is required.").max(150),
  company: companyField,
  linkedin_url: optionalUrl,
  batch: batchField.optional(),
});

export const importAlumniSchema = z.object({
  items: z
    .array(importItemSchema)
    .min(1, "No rows to import.")
    .max(2000, "Too many rows (max 2000)."),
  mode: z.enum(["append", "replace"]),
  batch: batchField.optional(),
});

export type AlumniQueryInput = z.infer<typeof alumniQuerySchema>;
export type CreateAlumniInput = z.infer<typeof createAlumniSchema>;
export type UpdateAlumniInput = z.infer<typeof updateAlumniSchema>;
export type ImportAlumniInput = z.infer<typeof importAlumniSchema>;
