import { request } from "./client";

export type PublicationType = "journal" | "conference" | "book" | "other";

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string | null;
  year: number | null;
  url: string | null;
  type: PublicationType;
}

export interface StudyMaterial {
  id: string;
  title: string;
  description: string | null;
  subject: string | null;
  file_url: string | null;
  external_url: string | null;
  year: number | null;
}

export interface Course {
  id: string;
  name: string;
  code: string | null;
  semester: string | null;
}

export interface Award {
  id: string;
  title: string;
  year: number | null;
  description: string | null;
}

export interface TeacherProfile {
  id: string;
  facultyId: string;
  adminId: string;
  bio: string | null;
  research_interests: string[];
  publications: Publication[];
  study_materials: StudyMaterial[];
  courses_taught: Course[];
  awards: Award[];
  created_at: string;
  updated_at: string;
}

export interface TeacherProfileStub {
  id: string;
  facultyId: string;
  adminId: string;
}

export type PublicationInput = Omit<Publication, "id">;
export type StudyMaterialInput = Omit<StudyMaterial, "id">;
export type CourseInput = Omit<Course, "id">;
export type AwardInput = Omit<Award, "id">;

export const teacherProfileApi = {
  list: () =>
    request<{ success: true; data: TeacherProfileStub[] }>("/api/teacher-profiles"),

  getByFacultyId: (facultyId: string) =>
    request<{ success: true; data: TeacherProfile }>(`/api/teacher-profiles/${facultyId}`),

  me: () =>
    request<{ success: true; data: TeacherProfile }>("/api/teacher-profiles/me"),

  updateMe: (data: { bio?: string | null; research_interests?: string[] }) =>
    request<{ success: true; data: TeacherProfile }>("/api/teacher-profiles/me", {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  create: (data: { facultyId: string; adminId: string }) =>
    request<{ success: true; data: TeacherProfile }>("/api/teacher-profiles", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    request<{ success: true; message: string }>(`/api/teacher-profiles/${id}`, {
      method: "DELETE",
    }),

  // Publications
  addPublication: (data: PublicationInput) =>
    request<{ success: true; data: TeacherProfile }>("/api/teacher-profiles/me/publications", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updatePublication: (id: string, data: PublicationInput) =>
    request<{ success: true; data: TeacherProfile }>(`/api/teacher-profiles/me/publications/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  deletePublication: (id: string) =>
    request<{ success: true; data: TeacherProfile }>(`/api/teacher-profiles/me/publications/${id}`, {
      method: "DELETE",
    }),

  // Study Materials
  addStudyMaterial: (data: StudyMaterialInput) =>
    request<{ success: true; data: TeacherProfile }>("/api/teacher-profiles/me/study-materials", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateStudyMaterial: (id: string, data: StudyMaterialInput) =>
    request<{ success: true; data: TeacherProfile }>(`/api/teacher-profiles/me/study-materials/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  deleteStudyMaterial: (id: string) =>
    request<{ success: true; data: TeacherProfile }>(`/api/teacher-profiles/me/study-materials/${id}`, {
      method: "DELETE",
    }),

  // Courses
  addCourse: (data: CourseInput) =>
    request<{ success: true; data: TeacherProfile }>("/api/teacher-profiles/me/courses", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateCourse: (id: string, data: CourseInput) =>
    request<{ success: true; data: TeacherProfile }>(`/api/teacher-profiles/me/courses/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  deleteCourse: (id: string) =>
    request<{ success: true; data: TeacherProfile }>(`/api/teacher-profiles/me/courses/${id}`, {
      method: "DELETE",
    }),

  // Awards
  addAward: (data: AwardInput) =>
    request<{ success: true; data: TeacherProfile }>("/api/teacher-profiles/me/awards", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateAward: (id: string, data: AwardInput) =>
    request<{ success: true; data: TeacherProfile }>(`/api/teacher-profiles/me/awards/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  deleteAward: (id: string) =>
    request<{ success: true; data: TeacherProfile }>(`/api/teacher-profiles/me/awards/${id}`, {
      method: "DELETE",
    }),
};
