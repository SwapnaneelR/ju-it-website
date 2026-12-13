import mongoose, { Schema, Document, Model } from "mongoose";

export const MIN_ALUMNI_BATCH = 2004;

export interface IAlumni extends Document {
  name: string;
  company: string | null;
  linkedin_url: string | null;
  batch: number;
  createdAt: Date;
  updatedAt: Date;
}

const alumniSchema = new Schema<IAlumni>(
  {
    name: { type: String, required: true, trim: true },
    company: { type: String, default: null },
    linkedin_url: { type: String, default: null },
    batch: { type: Number, required: true, min: MIN_ALUMNI_BATCH },
  },
  { timestamps: true },
);

alumniSchema.index({ batch: -1, name: 1 });

export const Alumni: Model<IAlumni> =
  mongoose.models["Alumni"] ?? mongoose.model<IAlumni>("Alumni", alumniSchema);
