import mongoose, { Schema, Document, Model } from "mongoose";

export const PUBLICATION_TYPES = ["journal", "conference", "book", "other"] as const;
export type PublicationType = (typeof PUBLICATION_TYPES)[number];

export interface IPublication {
  _id: mongoose.Types.ObjectId;
  title: string;
  authors: string;
  venue: string | null;
  year: number | null;
  url: string | null;
  type: PublicationType;
}

export interface IStudyMaterial {
  _id: mongoose.Types.ObjectId;
  title: string;
  description: string | null;
  subject: string | null;
  file_url: string | null;
  external_url: string | null;
  year: number | null;
}

export interface ICourse {
  _id: mongoose.Types.ObjectId;
  name: string;
  code: string | null;
  semester: string | null;
}

export interface IAward {
  _id: mongoose.Types.ObjectId;
  title: string;
  year: number | null;
  description: string | null;
}

export interface ITeacherProfile extends Document {
  facultyId: mongoose.Types.ObjectId;
  adminId: mongoose.Types.ObjectId;
  bio: string | null;
  research_interests: string[];
  publications: IPublication[];
  study_materials: IStudyMaterial[];
  courses_taught: ICourse[];
  awards: IAward[];
  createdAt: Date;
  updatedAt: Date;
}

const publicationSchema = new Schema<IPublication>({
  title: { type: String, required: true, trim: true, maxlength: 500 },
  authors: { type: String, required: true, trim: true, maxlength: 500 },
  venue: { type: String, default: null, trim: true, maxlength: 300 },
  year: { type: Number, default: null, min: 1900, max: 2100 },
  url: { type: String, default: null },
  type: { type: String, enum: PUBLICATION_TYPES, required: true },
});

const studyMaterialSchema = new Schema<IStudyMaterial>({
  title: { type: String, required: true, trim: true, maxlength: 300 },
  description: { type: String, default: null, trim: true, maxlength: 1000 },
  subject: { type: String, default: null, trim: true, maxlength: 200 },
  file_url: { type: String, default: null },
  external_url: { type: String, default: null },
  year: { type: Number, default: null, min: 1900, max: 2100 },
});

const courseSchema = new Schema<ICourse>({
  name: { type: String, required: true, trim: true, maxlength: 300 },
  code: { type: String, default: null, trim: true, maxlength: 50 },
  semester: { type: String, default: null, trim: true, maxlength: 100 },
});

const awardSchema = new Schema<IAward>({
  title: { type: String, required: true, trim: true, maxlength: 300 },
  year: { type: Number, default: null, min: 1900, max: 2100 },
  description: { type: String, default: null, trim: true, maxlength: 500 },
});

const teacherProfileSchema = new Schema<ITeacherProfile>(
  {
    facultyId: { type: Schema.Types.ObjectId, ref: "Faculty", required: true, unique: true },
    adminId: { type: Schema.Types.ObjectId, ref: "Admin", required: true, unique: true },
    bio: { type: String, default: null, trim: true, maxlength: 3000 },
    research_interests: [{ type: String, trim: true, maxlength: 100 }],
    publications: [publicationSchema],
    study_materials: [studyMaterialSchema],
    courses_taught: [courseSchema],
    awards: [awardSchema],
  },
  { timestamps: true },
);

export const TeacherProfile: Model<ITeacherProfile> =
  mongoose.models["TeacherProfile"] ??
  mongoose.model<ITeacherProfile>("TeacherProfile", teacherProfileSchema);
