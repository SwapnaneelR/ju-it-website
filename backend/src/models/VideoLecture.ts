import mongoose, { Schema, Document, Model } from "mongoose";

export interface IVideoLecture extends Document {
  subject: string;
  title: string;
  /** Day the lecture was given, as YYYY-MM-DD. */
  date: string | null;
  url: string;
}

const videoLectureSchema = new Schema<IVideoLecture>(
  {
    subject: { type: String, required: true },
    title: { type: String, required: true },
    date: { type: String, default: null },
    url: { type: String, required: true },
  },
  { timestamps: true },
);

videoLectureSchema.index({ subject: 1, date: 1 });

export const VideoLecture: Model<IVideoLecture> =
  mongoose.models["VideoLecture"] ?? mongoose.model<IVideoLecture>("VideoLecture", videoLectureSchema);
