import { AppError } from "../middleware/error.middleware";
import { Curriculum, type ICurriculum, type Program } from "../models/Curriculum";
import type {
  CreateCurriculumInput,
  UpdateCurriculumInput,
} from "../validators/curriculum.validator";
import * as drive from "./drive.service";
import { claimUpload, discardUpload, trashReplaced } from "./upload.service";

const FILE_TYPES = ["pdf", "docx"] as const;

export function toPublicCurriculum(doc: ICurriculum) {
  const url = (id: string | null) => (id ? drive.downloadUrl(id) : null);
  return {
    id: String(doc._id),
    program: doc.program,
    years: doc.years,
    syllabus_url: url(doc.syllabus_file_id),
    curriculum_url: url(doc.curriculum_file_id),
  };
}

/** UG before PG, newest years first. */
export async function listCurriculum() {
  const docs = await Curriculum.find().sort({ program: -1, years: -1 });
  return docs.map(toPublicCurriculum);
}

async function assertFree(program: Program, years: string): Promise<void> {
  if (await Curriculum.exists({ program, years })) {
    throw new AppError(409, `${program} ${years} already exists.`);
  }
}

function assertDifferent(a?: string | null, b?: string | null): void {
  if (a && a === b) {
    throw new AppError(400, "Upload the syllabus and curriculum as separate files.");
  }
}

export async function createCurriculum(input: CreateCurriculumInput) {
  const { program, years, syllabusFileId, curriculumFileId } = input;
  try {
    assertDifferent(syllabusFileId, curriculumFileId);
    await assertFree(program, years);
    if (syllabusFileId) await claimUpload(syllabusFileId, FILE_TYPES);
    if (curriculumFileId) await claimUpload(curriculumFileId, FILE_TYPES);
    const doc = await Curriculum.create({
      program,
      years,
      syllabus_file_id: syllabusFileId ?? null,
      curriculum_file_id: curriculumFileId ?? null,
    });
    return toPublicCurriculum(doc);
  } catch (err) {
    if (syllabusFileId) await discardUpload(syllabusFileId);
    if (curriculumFileId) await discardUpload(curriculumFileId);
    throw err;
  }
}

export async function updateCurriculum(id: string, input: UpdateCurriculumInput) {
  const { years, syllabusFileId, curriculumFileId } = input;
  try {
    const doc = await Curriculum.findById(id);
    if (!doc) throw new AppError(404, "Curriculum entry not found.");

    if (years && years !== doc.years) {
      await assertFree(doc.program, years);
      doc.years = years;
    }

    const replaced: string[] = [];
    const apply = async (field: "syllabus_file_id" | "curriculum_file_id", next?: string | null) => {
      const old = doc[field];
      if (next === undefined || next === old) return;
      if (next) await claimUpload(next, FILE_TYPES);
      if (old) replaced.push(old);
      doc[field] = next;
    };
    assertDifferent(
      syllabusFileId === undefined ? doc.syllabus_file_id : syllabusFileId,
      curriculumFileId === undefined ? doc.curriculum_file_id : curriculumFileId,
    );
    await apply("syllabus_file_id", syllabusFileId);
    await apply("curriculum_file_id", curriculumFileId);

    await doc.save();
    // Only after saving, so a failed request never loses the old file.
    for (const old of replaced) await trashReplaced(old);
    return toPublicCurriculum(doc);
  } catch (err) {
    if (syllabusFileId) await discardUpload(syllabusFileId);
    if (curriculumFileId) await discardUpload(curriculumFileId);
    throw err;
  }
}

export async function deleteCurriculum(id: string): Promise<void> {
  const doc = await Curriculum.findByIdAndDelete(id);
  if (!doc) throw new AppError(404, "Curriculum entry not found.");
  for (const fileId of [doc.syllabus_file_id, doc.curriculum_file_id]) {
    if (fileId) await trashReplaced(fileId);
  }
}
