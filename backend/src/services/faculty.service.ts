import mongoose from "mongoose";
import { Faculty as FacultyModel, type IFaculty, type FacultyCategory } from "../models/Faculty";
import { AppError } from "../middleware/error.middleware";
import { deleteImage, isBlobUrl } from "./blob.service";
import type {
  FacultyQueryInput,
  CreateFacultyInput,
  UpdateFacultyInput,
} from "../validators/faculty.validator";

interface FacultyLike {
  _id: mongoose.Types.ObjectId;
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
    google_scholar?: string | null;
  };
  createdAt: Date;
  updatedAt: Date;
}

function drivePhotoUrl(fileId: string | null): string | null {
  if (!fileId) return null;
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w400`;
}

export function toPublicFaculty(doc: FacultyLike): Record<string, unknown> {
  return {
    id: doc._id.toString(),
    name: doc.name,
    designation: doc.designation,
    email: doc.email,
    qualification: doc.qualification,
    category: doc.category,
    photo_url: doc.photo_url ?? drivePhotoUrl(doc.photo_drive_file_id),
    relevant_links: {
      ieee_explore: doc.relevant_links?.ieee_explore ?? null,
      dblp: doc.relevant_links?.dblp ?? null,
      google_scholar: doc.relevant_links?.google_scholar ?? null,
    },
    created_at: new Date(doc.createdAt).toISOString(),
    updated_at: new Date(doc.updatedAt).toISOString(),
  };
}

export async function listFaculty(
  input: FacultyQueryInput,
): Promise<Record<string, unknown>[]> {
  const filter = input.category ? { category: input.category } : {};
  const rows = await FacultyModel.find(filter).sort({ createdAt: 1 }).lean();
  return rows.map((row) => toPublicFaculty(row as unknown as FacultyLike));
}

export async function createFaculty(
  input: CreateFacultyInput,
): Promise<Record<string, unknown>> {
  const doc = await FacultyModel.create({
    name: input.name,
    designation: input.designation ?? null,
    email: input.email ?? null,
    qualification: input.qualification ?? null,
    category: input.category,
    photo_url: input.photo_url ?? null,
    relevant_links: {
      ieee_explore: input.relevant_links?.ieee_explore ?? null,
      dblp: input.relevant_links?.dblp ?? null,
      google_scholar: input.relevant_links?.google_scholar ?? null,
    },
  });
  return toPublicFaculty(doc.toObject() as unknown as FacultyLike);
}

export async function updateFaculty(
  id: string,
  input: UpdateFacultyInput,
): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(404, "Faculty member not found.");
  }

  const existing = await FacultyModel.findById(id).lean();
  if (!existing) throw new AppError(404, "Faculty member not found.");

  const oldPhotoUrl = (existing as unknown as FacultyLike).photo_url;

  const update: Record<string, unknown> = {};
  if (input.name !== undefined) update["name"] = input.name;
  if (input.designation !== undefined) update["designation"] = input.designation;
  if (input.email !== undefined) update["email"] = input.email;
  if (input.qualification !== undefined) update["qualification"] = input.qualification;
  if (input.category !== undefined) update["category"] = input.category;
  if (input.photo_url !== undefined) {
    update["photo_url"] = input.photo_url;
  }
  if (input.relevant_links !== undefined) {
    update["relevant_links"] = {
      ieee_explore: input.relevant_links.ieee_explore ?? null,
      dblp: input.relevant_links.dblp ?? null,
      google_scholar: input.relevant_links.google_scholar ?? null,
    };
  }

  const doc = await FacultyModel.findByIdAndUpdate(
    id,
    { $set: update },
    { new: true, runValidators: true },
  ).lean();

  if (!doc) throw new AppError(404, "Faculty member not found.");

  if (
    input.photo_url !== undefined &&
    oldPhotoUrl &&
    isBlobUrl(oldPhotoUrl) &&
    oldPhotoUrl !== input.photo_url
  ) {
    await deleteImage(oldPhotoUrl);
  }

  return toPublicFaculty(doc as unknown as FacultyLike);
}

export async function deleteFaculty(id: string): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(404, "Faculty member not found.");
  }

  const doc = await FacultyModel.findByIdAndDelete(id).lean();
  if (!doc) throw new AppError(404, "Faculty member not found.");

  const photoUrl = (doc as unknown as FacultyLike).photo_url;
  if (photoUrl && isBlobUrl(photoUrl)) await deleteImage(photoUrl);
}

export async function getFaculty(id: string): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(404, "Faculty member not found.");
  }
  const doc = await FacultyModel.findById(id).lean();
  if (!doc) throw new AppError(404, "Faculty member not found.");
  return toPublicFaculty(doc as unknown as FacultyLike);
}
