import mongoose, { type QueryFilter } from "mongoose";
import { Alumni as AlumniModel, type IAlumni } from "../models/Alumni";
import { AppError } from "../middleware/error.middleware";
import { escapeRegex } from "../utils/regex";
import type {
  AlumniQueryInput,
  CreateAlumniInput,
  ImportAlumniInput,
  UpdateAlumniInput,
} from "../validators/alumni.validator";

interface AlumniLike {
  _id: mongoose.Types.ObjectId;
  name: string;
  company: string | null;
  linkedin_url: string | null;
  batch: number;
}

export interface AlumniListResult {
  data: Record<string, unknown>[];
  batch: number | null;
  batches: number[];
}

export interface AlumniImportResult {
  created: number;
  updated: number;
  deleted: number;
}

export function toPublicAlumni(doc: AlumniLike): Record<string, unknown> {
  return {
    id: doc._id.toString(),
    name: doc.name,
    company: doc.company ?? null,
    linkedin_url: doc.linkedin_url ?? null,
    batch: doc.batch,
  };
}

async function listBatches(): Promise<number[]> {
  const values = (await AlumniModel.distinct("batch")) as number[];
  return values.sort((a, b) => b - a);
}

export async function listAlumni(
  input: AlumniQueryInput,
): Promise<AlumniListResult> {
  const batches = await listBatches();
  const selected = input.batch ?? batches[0] ?? null;

  if (selected == null) {
    return { data: [], batch: null, batches: [] };
  }

  const filters: QueryFilter<IAlumni>[] = [{ batch: selected }];

  const search = input.search?.trim();
  if (search) {
    const pattern = escapeRegex(search);
    filters.push({
      $or: [
        { name: { $regex: pattern, $options: "i" } },
        { company: { $regex: pattern, $options: "i" } },
      ],
    });
  }

  const rows = await AlumniModel.find({ $and: filters })
    .sort({ name: 1 })
    .lean();

  return {
    data: rows.map((row) => toPublicAlumni(row as unknown as AlumniLike)),
    batch: selected,
    batches,
  };
}

export async function createAlumni(
  input: CreateAlumniInput,
): Promise<Record<string, unknown>> {
  const doc = await AlumniModel.create({
    name: input.name,
    company: input.company ?? null,
    linkedin_url: input.linkedin_url ?? null,
    batch: input.batch,
  });

  return toPublicAlumni(doc.toObject() as unknown as AlumniLike);
}

export async function updateAlumni(
  id: string,
  input: UpdateAlumniInput,
): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(404, "Alumni not found.");
  }

  const update: Record<string, unknown> = {};
  if (input.name !== undefined) update["name"] = input.name;
  if (input.company !== undefined) update["company"] = input.company ?? null;
  if (input.linkedin_url !== undefined) {
    update["linkedin_url"] = input.linkedin_url ?? null;
  }
  if (input.batch !== undefined) update["batch"] = input.batch;

  const doc = await AlumniModel.findByIdAndUpdate(
    id,
    { $set: update },
    { new: true, runValidators: true },
  ).lean();

  if (!doc) throw new AppError(404, "Alumni not found.");

  return toPublicAlumni(doc as unknown as AlumniLike);
}

export async function deleteAlumni(id: string): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(404, "Alumni not found.");
  }

  const result = await AlumniModel.findByIdAndDelete(id);
  if (!result) throw new AppError(404, "Alumni not found.");
}

interface ImportRow {
  name: string;
  company: string | null;
  linkedin_url: string | null;
  batch: number;
}

function resolveRows(input: ImportAlumniInput): ImportRow[] {
  return input.items.map((item, index) => {
    const batch = item.batch ?? input.batch;
    if (batch == null) {
      throw new AppError(400, `Row ${index + 1}: batch is required.`);
    }
    return {
      name: item.name,
      company: item.company ?? null,
      linkedin_url: item.linkedin_url ?? null,
      batch,
    };
  });
}

function rowKeyFilter(row: ImportRow): QueryFilter<IAlumni> {
  if (row.linkedin_url) {
    return { batch: row.batch, linkedin_url: row.linkedin_url };
  }
  return {
    batch: row.batch,
    name: new RegExp(`^${escapeRegex(row.name)}$`, "i"),
  };
}

export async function importAlumni(
  input: ImportAlumniInput,
): Promise<AlumniImportResult> {
  const rows = resolveRows(input);

  if (input.mode === "replace") {
    const batches = [...new Set(rows.map((row) => row.batch))];
    const removed = await AlumniModel.deleteMany({ batch: { $in: batches } });
    const inserted = await AlumniModel.insertMany(rows);
    return {
      created: inserted.length,
      updated: 0,
      deleted: removed.deletedCount ?? 0,
    };
  }

  let created = 0;
  let updated = 0;

  for (const row of rows) {
    const existing = await AlumniModel.findOne(rowKeyFilter(row));
    if (existing) {
      existing.set(row);
      await existing.save();
      updated += 1;
    } else {
      await AlumniModel.create(row);
      created += 1;
    }
  }

  return { created, updated, deleted: 0 };
}
