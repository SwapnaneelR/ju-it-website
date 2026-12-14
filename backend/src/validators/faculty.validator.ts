import { z } from "zod";
import { FACULTY_CATEGORIES } from "../models/Faculty";

const optionalUrl = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? null : value),
  z.string().trim().url("Must be a valid URL.").nullable().optional(),
);

// A blank field means "not known".
const blankToNull = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? null : value;

const optionalText = (max: number) =>
  z.preprocess(blankToNull, z.string().trim().max(max).nullable().optional());

const optionalEmail = z.preprocess(
  blankToNull,
  z.string().trim().email("email must be valid.").max(200).nullable().optional(),
);

const relevantLinksSchema = z
  .object({
    ieee_explore: optionalUrl,
    dblp: optionalUrl,
    google_scholar: optionalUrl,
  })
  .optional();

export const facultyQuerySchema = z.object({
  category: z.enum(FACULTY_CATEGORIES).optional(),
});

export const createFacultySchema = z.object({
  name: z.string().trim().min(1, "name is required.").max(200),
  designation: optionalText(200),
  email: optionalEmail,
  qualification: optionalText(500),
  category: z.enum(FACULTY_CATEGORIES, { message: "category must be faculty, staff, or ex_faculty." }),
  photo_url: optionalUrl,
  relevant_links: relevantLinksSchema,
});

export const updateFacultySchema = z
  .object({
    name: z.string().trim().min(1, "name is required.").max(200).optional(),
    designation: optionalText(200),
    email: optionalEmail,
    qualification: optionalText(500),
    category: z.enum(FACULTY_CATEGORIES, { message: "category must be faculty, staff, or ex_faculty." }).optional(),
    photo_url: optionalUrl,
    relevant_links: relevantLinksSchema,
  })
  .strict();

export type FacultyQueryInput = z.infer<typeof facultyQuerySchema>;
export type CreateFacultyInput = z.infer<typeof createFacultySchema>;
export type UpdateFacultyInput = z.infer<typeof updateFacultySchema>;
