import { z } from "zod";
import { PUBLICATION_TYPES } from "../models/TeacherProfile";

const optionalUrl = z.preprocess(
  (v) => (typeof v === "string" && v.trim() === "" ? null : v),
  z.string().trim().url("Must be a valid URL.").nullable().optional(),
);

const optionalText = (max: number) =>
  z.preprocess(
    (v) => (typeof v === "string" && v.trim() === "" ? null : v),
    z.string().trim().max(max).nullable().optional(),
  );

const optionalYear = z.number().int().min(1900).max(2100).nullable().optional();

export const createProfileSchema = z.object({
  facultyId: z.string().min(1, "facultyId is required"),
  adminId: z.string().min(1, "adminId is required"),
});

export const updateProfileSchema = z.object({
  bio: optionalText(3000),
  research_interests: z
    .array(z.string().trim().min(1).max(100))
    .max(30)
    .optional(),
});

export const publicationSchema = z.object({
  title: z.string().trim().min(1).max(500),
  authors: z.string().trim().min(1).max(500),
  venue: optionalText(300),
  year: optionalYear,
  url: optionalUrl,
  type: z.enum(PUBLICATION_TYPES),
});

export const studyMaterialSchema = z.object({
  title: z.string().trim().min(1).max(300),
  description: optionalText(1000),
  subject: optionalText(200),
  file_url: optionalUrl,
  external_url: optionalUrl,
  year: optionalYear,
});

export const courseSchema = z.object({
  name: z.string().trim().min(1).max(300),
  code: optionalText(50),
  semester: optionalText(100),
});

export const awardSchema = z.object({
  title: z.string().trim().min(1).max(300),
  year: optionalYear,
  description: optionalText(500),
});

export type CreateProfileInput = z.infer<typeof createProfileSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type PublicationInput = z.infer<typeof publicationSchema>;
export type StudyMaterialInput = z.infer<typeof studyMaterialSchema>;
export type CourseInput = z.infer<typeof courseSchema>;
export type AwardInput = z.infer<typeof awardSchema>;
