import mongoose from "mongoose";
import { TeacherProfile } from "../models/TeacherProfile";
import { Faculty } from "../models/Faculty";
import { Admin } from "../models/Admin";
import { AppError } from "../middleware/error.middleware";
import type {
  CreateProfileInput,
  UpdateProfileInput,
  PublicationInput,
  StudyMaterialInput,
  CourseInput,
  AwardInput,
} from "../validators/teacherProfile.validator";

function toPublicProfile(profile: InstanceType<typeof TeacherProfile>): Record<string, unknown> {
  const obj = profile.toObject() as unknown as Record<string, unknown> & {
    _id: mongoose.Types.ObjectId;
    facultyId: mongoose.Types.ObjectId;
    adminId: mongoose.Types.ObjectId;
  };
  return {
    id: obj._id.toString(),
    facultyId: obj.facultyId.toString(),
    adminId: obj.adminId.toString(),
    bio: obj.bio,
    research_interests: obj.research_interests,
    publications: (obj.publications as Array<Record<string, unknown>>).map((p) => ({
      ...p,
      id: (p["_id"] as mongoose.Types.ObjectId).toString(),
      _id: undefined,
    })),
    study_materials: (obj.study_materials as Array<Record<string, unknown>>).map((m) => ({
      ...m,
      id: (m["_id"] as mongoose.Types.ObjectId).toString(),
      _id: undefined,
    })),
    courses_taught: (obj.courses_taught as Array<Record<string, unknown>>).map((c) => ({
      ...c,
      id: (c["_id"] as mongoose.Types.ObjectId).toString(),
      _id: undefined,
    })),
    awards: (obj.awards as Array<Record<string, unknown>>).map((a) => ({
      ...a,
      id: (a["_id"] as mongoose.Types.ObjectId).toString(),
      _id: undefined,
    })),
    created_at: (obj.createdAt as Date).toISOString(),
    updated_at: (obj.updatedAt as Date).toISOString(),
  };
}

export async function listProfiles(): Promise<Record<string, unknown>[]> {
  const profiles = await TeacherProfile.find().lean();
  return profiles.map((p) => ({
    id: (p._id as mongoose.Types.ObjectId).toString(),
    facultyId: p.facultyId.toString(),
    adminId: p.adminId.toString(),
  }));
}

export async function createProfile(input: CreateProfileInput): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(input.facultyId)) {
    throw new AppError(400, "Invalid facultyId");
  }
  if (!mongoose.Types.ObjectId.isValid(input.adminId)) {
    throw new AppError(400, "Invalid adminId");
  }

  const [faculty, admin] = await Promise.all([
    Faculty.findById(input.facultyId),
    Admin.findById(input.adminId),
  ]);
  if (!faculty) throw new AppError(404, "Faculty member not found");
  if (!admin) throw new AppError(404, "Admin not found");
  if (admin.role !== "teacher") throw new AppError(400, "Admin must have role 'teacher'");

  const existing = await TeacherProfile.findOne({
    $or: [{ facultyId: input.facultyId }, { adminId: input.adminId }],
  });
  if (existing) throw new AppError(409, "Teacher profile already exists for this faculty or admin");

  const profile = await TeacherProfile.create({
    facultyId: input.facultyId,
    adminId: input.adminId,
    bio: null,
    research_interests: [],
    publications: [],
    study_materials: [],
    courses_taught: [],
    awards: [],
  });
  return toPublicProfile(profile);
}

export async function deleteProfile(id: string): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(id)) throw new AppError(404, "Profile not found");
  const doc = await TeacherProfile.findByIdAndDelete(id);
  if (!doc) throw new AppError(404, "Profile not found");
}

export async function getProfileByFacultyId(facultyId: string): Promise<Record<string, unknown> | null> {
  if (!mongoose.Types.ObjectId.isValid(facultyId)) return null;
  const profile = await TeacherProfile.findOne({ facultyId });
  if (!profile) return null;
  return toPublicProfile(profile);
}

export async function getMyProfile(adminId: string): Promise<Record<string, unknown>> {
  const profile = await TeacherProfile.findOne({ adminId });
  if (!profile) throw new AppError(404, "No teacher profile linked to your account");
  return toPublicProfile(profile);
}

export async function updateMyProfile(adminId: string, input: UpdateProfileInput): Promise<Record<string, unknown>> {
  const update: Record<string, unknown> = {};
  if (input.bio !== undefined) update["bio"] = input.bio;
  if (input.research_interests !== undefined) update["research_interests"] = input.research_interests;

  const profile = await TeacherProfile.findOneAndUpdate(
    { adminId },
    { $set: update },
    { new: true, runValidators: true },
  );
  if (!profile) throw new AppError(404, "No teacher profile linked to your account");
  return toPublicProfile(profile);
}

// --- Publications ---

export async function addPublication(adminId: string, input: PublicationInput): Promise<Record<string, unknown>> {
  const profile = await TeacherProfile.findOneAndUpdate(
    { adminId },
    { $push: { publications: input } },
    { new: true, runValidators: true },
  );
  if (!profile) throw new AppError(404, "No teacher profile linked to your account");
  return toPublicProfile(profile);
}

export async function updatePublication(adminId: string, pubId: string, input: PublicationInput): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(pubId)) throw new AppError(404, "Publication not found");
  const profile = await TeacherProfile.findOneAndUpdate(
    { adminId, "publications._id": pubId },
    {
      $set: {
        "publications.$.title": input.title,
        "publications.$.authors": input.authors,
        "publications.$.venue": input.venue ?? null,
        "publications.$.year": input.year ?? null,
        "publications.$.url": input.url ?? null,
        "publications.$.type": input.type,
      },
    },
    { new: true, runValidators: true },
  );
  if (!profile) throw new AppError(404, "Publication not found");
  return toPublicProfile(profile);
}

export async function deletePublication(adminId: string, pubId: string): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(pubId)) throw new AppError(404, "Publication not found");
  const profile = await TeacherProfile.findOneAndUpdate(
    { adminId },
    { $pull: { publications: { _id: pubId } } },
    { new: true },
  );
  if (!profile) throw new AppError(404, "No teacher profile linked to your account");
  return toPublicProfile(profile);
}

// --- Study Materials ---

export async function addStudyMaterial(adminId: string, input: StudyMaterialInput): Promise<Record<string, unknown>> {
  const profile = await TeacherProfile.findOneAndUpdate(
    { adminId },
    { $push: { study_materials: input } },
    { new: true, runValidators: true },
  );
  if (!profile) throw new AppError(404, "No teacher profile linked to your account");
  return toPublicProfile(profile);
}

export async function updateStudyMaterial(adminId: string, matId: string, input: StudyMaterialInput): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(matId)) throw new AppError(404, "Study material not found");
  const profile = await TeacherProfile.findOneAndUpdate(
    { adminId, "study_materials._id": matId },
    {
      $set: {
        "study_materials.$.title": input.title,
        "study_materials.$.description": input.description ?? null,
        "study_materials.$.subject": input.subject ?? null,
        "study_materials.$.file_url": input.file_url ?? null,
        "study_materials.$.external_url": input.external_url ?? null,
        "study_materials.$.year": input.year ?? null,
      },
    },
    { new: true, runValidators: true },
  );
  if (!profile) throw new AppError(404, "Study material not found");
  return toPublicProfile(profile);
}

export async function deleteStudyMaterial(adminId: string, matId: string): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(matId)) throw new AppError(404, "Study material not found");
  const profile = await TeacherProfile.findOneAndUpdate(
    { adminId },
    { $pull: { study_materials: { _id: matId } } },
    { new: true },
  );
  if (!profile) throw new AppError(404, "No teacher profile linked to your account");
  return toPublicProfile(profile);
}

// --- Courses ---

export async function addCourse(adminId: string, input: CourseInput): Promise<Record<string, unknown>> {
  const profile = await TeacherProfile.findOneAndUpdate(
    { adminId },
    { $push: { courses_taught: input } },
    { new: true, runValidators: true },
  );
  if (!profile) throw new AppError(404, "No teacher profile linked to your account");
  return toPublicProfile(profile);
}

export async function updateCourse(adminId: string, courseId: string, input: CourseInput): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(courseId)) throw new AppError(404, "Course not found");
  const profile = await TeacherProfile.findOneAndUpdate(
    { adminId, "courses_taught._id": courseId },
    {
      $set: {
        "courses_taught.$.name": input.name,
        "courses_taught.$.code": input.code ?? null,
        "courses_taught.$.semester": input.semester ?? null,
      },
    },
    { new: true, runValidators: true },
  );
  if (!profile) throw new AppError(404, "Course not found");
  return toPublicProfile(profile);
}

export async function deleteCourse(adminId: string, courseId: string): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(courseId)) throw new AppError(404, "Course not found");
  const profile = await TeacherProfile.findOneAndUpdate(
    { adminId },
    { $pull: { courses_taught: { _id: courseId } } },
    { new: true },
  );
  if (!profile) throw new AppError(404, "No teacher profile linked to your account");
  return toPublicProfile(profile);
}

// --- Awards ---

export async function addAward(adminId: string, input: AwardInput): Promise<Record<string, unknown>> {
  const profile = await TeacherProfile.findOneAndUpdate(
    { adminId },
    { $push: { awards: input } },
    { new: true, runValidators: true },
  );
  if (!profile) throw new AppError(404, "No teacher profile linked to your account");
  return toPublicProfile(profile);
}

export async function updateAward(adminId: string, awardId: string, input: AwardInput): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(awardId)) throw new AppError(404, "Award not found");
  const profile = await TeacherProfile.findOneAndUpdate(
    { adminId, "awards._id": awardId },
    {
      $set: {
        "awards.$.title": input.title,
        "awards.$.year": input.year ?? null,
        "awards.$.description": input.description ?? null,
      },
    },
    { new: true, runValidators: true },
  );
  if (!profile) throw new AppError(404, "Award not found");
  return toPublicProfile(profile);
}

export async function deleteAward(adminId: string, awardId: string): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(awardId)) throw new AppError(404, "Award not found");
  const profile = await TeacherProfile.findOneAndUpdate(
    { adminId },
    { $pull: { awards: { _id: awardId } } },
    { new: true },
  );
  if (!profile) throw new AppError(404, "No teacher profile linked to your account");
  return toPublicProfile(profile);
}

