import mongoose from "mongoose";
import { Faculty as FacultyModel, type IFaculty, type FacultyCategory } from "../models/Faculty";
import { AppError } from "../middleware/error.middleware";
import { claimUpload, discardUpload, trashReplaced } from "./upload.service";
import type {
  FacultyQueryInput,
  CreateFacultyInput,
  UpdateFacultyInput,
} from "../validators/faculty.validator";

const IMAGE_TYPES = ["jpeg", "png"] as const;

interface FacultyLike {
  _id: mongoose.Types.ObjectId;
  name: string;
  designation: string;
  email: string;
  qualification: string;
  category: FacultyCategory;
  photo_drive_file_id: string | null;
  relevant_links: {
    ieee_explore: string | null;
    dblp: string | null;
  };
  createdAt: Date;
  updatedAt: Date;
}

function photoUrl(fileId: string | null): string | null {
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
    photo_url: photoUrl(doc.photo_drive_file_id),
    relevant_links: {
      ieee_explore: doc.relevant_links?.ieee_explore ?? null,
      dblp: doc.relevant_links?.dblp ?? null,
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
  if (input.photo_drive_file_id) {
    await claimUpload(input.photo_drive_file_id, IMAGE_TYPES);
  }

  try {
    const doc = await FacultyModel.create({
      name: input.name,
      designation: input.designation,
      email: input.email,
      qualification: input.qualification,
      category: input.category,
      photo_drive_file_id: input.photo_drive_file_id ?? null,
      relevant_links: {
        ieee_explore: input.relevant_links?.ieee_explore ?? null,
        dblp: input.relevant_links?.dblp ?? null,
      },
    });
    return toPublicFaculty(doc.toObject() as unknown as FacultyLike);
  } catch (err) {
    if (input.photo_drive_file_id) {
      await discardUpload(input.photo_drive_file_id);
    }
    throw err;
  }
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

  const oldPhotoId = (existing as unknown as FacultyLike).photo_drive_file_id;

  if (input.photo_drive_file_id !== undefined && input.photo_drive_file_id !== null) {
    await claimUpload(input.photo_drive_file_id, IMAGE_TYPES);
  }

  const update: Record<string, unknown> = {};
  if (input.name !== undefined) update["name"] = input.name;
  if (input.designation !== undefined) update["designation"] = input.designation;
  if (input.email !== undefined) update["email"] = input.email;
  if (input.qualification !== undefined) update["qualification"] = input.qualification;
  if (input.category !== undefined) update["category"] = input.category;
  if (input.photo_drive_file_id !== undefined) {
    update["photo_drive_file_id"] = input.photo_drive_file_id;
  }
  if (input.relevant_links !== undefined) {
    update["relevant_links"] = {
      ieee_explore: input.relevant_links.ieee_explore ?? null,
      dblp: input.relevant_links.dblp ?? null,
    };
  }

  const doc = await FacultyModel.findByIdAndUpdate(
    id,
    { $set: update },
    { new: true, runValidators: true },
  ).lean();

  if (!doc) throw new AppError(404, "Faculty member not found.");

  if (
    input.photo_drive_file_id !== undefined &&
    oldPhotoId &&
    oldPhotoId !== input.photo_drive_file_id
  ) {
    await trashReplaced(oldPhotoId);
  }

  return toPublicFaculty(doc as unknown as FacultyLike);
}

export async function deleteFaculty(id: string): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(404, "Faculty member not found.");
  }

  const doc = await FacultyModel.findByIdAndDelete(id).lean();
  if (!doc) throw new AppError(404, "Faculty member not found.");

  const photoId = (doc as unknown as FacultyLike).photo_drive_file_id;
  if (photoId) await trashReplaced(photoId);
}

export async function getFaculty(id: string): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(404, "Faculty member not found.");
  }
  const doc = await FacultyModel.findById(id).lean();
  if (!doc) throw new AppError(404, "Faculty member not found.");
  return toPublicFaculty(doc as unknown as FacultyLike);
}
