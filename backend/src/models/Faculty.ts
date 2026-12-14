import mongoose, { Schema, Document, Model } from "mongoose";

export const FACULTY_CATEGORIES = ["faculty", "staff", "ex_faculty"] as const;
export type FacultyCategory = (typeof FACULTY_CATEGORIES)[number];

export interface IFaculty extends Document {
  name: string;
  designation: string | null;
  email: string | null;
  qualification: string | null;
  category: FacultyCategory;
  photo_drive_file_id: string | null;
  photo_url: string | null;
  relevant_links: {
    ieee_explore: string | null;
    dblp: string | null;
    google_scholar: string | null;
  };
  createdAt: Date;
  updatedAt: Date;
}

const facultySchema = new Schema<IFaculty>(
  {
    name: { type: String, required: true, trim: true },
    designation: { type: String, default: null, trim: true },
    email: { type: String, default: null, lowercase: true, trim: true },
    qualification: { type: String, default: null, trim: true },
    category: { type: String, enum: FACULTY_CATEGORIES, required: true },
    photo_drive_file_id: { type: String, default: null },
    photo_url: { type: String, default: null },
    relevant_links: {
      ieee_explore: { type: String, default: null },
      dblp: { type: String, default: null },
      google_scholar: { type: String, default: null },
    },
  },
  { timestamps: true },
);

facultySchema.index({ category: 1, createdAt: 1 });
// Unique only where there is one: most support staff have no email.
facultySchema.index(
  { email: 1 },
  { unique: true, partialFilterExpression: { email: { $type: "string" } } },
);

export const Faculty: Model<IFaculty> =
  mongoose.models["Faculty"] ?? mongoose.model<IFaculty>("Faculty", facultySchema);
