import mongoose, { Schema, Document, Model } from "mongoose";

export const PROGRAMS = ["UG", "PG"] as const;
export type Program = (typeof PROGRAMS)[number];

/** One year range of a programme, with its two downloadable files. */
export interface ICurriculum extends Document {
  program: Program;
  years: string;
  syllabus_file_id: string | null;
  curriculum_file_id: string | null;
}

const curriculumSchema = new Schema<ICurriculum>(
  {
    program: { type: String, enum: PROGRAMS, required: true },
    years: { type: String, required: true },
    syllabus_file_id: { type: String, default: null },
    curriculum_file_id: { type: String, default: null },
  },
  { timestamps: true },
);

curriculumSchema.index({ program: 1, years: 1 }, { unique: true });

export const Curriculum: Model<ICurriculum> =
  mongoose.models["Curriculum"] ?? mongoose.model<ICurriculum>("Curriculum", curriculumSchema);
