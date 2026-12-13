import { request } from "./client";

export type Program = "UG" | "PG";

export interface CurriculumEntry {
  id: string;
  program: Program;
  years: string;
  syllabus_url: string | null;
  curriculum_url: string | null;
}

/** The fields the admin form sends. Only those present are changed; null removes a file. */
export interface CurriculumInput {
  program?: Program;
  years?: string;
  syllabusFileId?: string | null;
  curriculumFileId?: string | null;
}

export const curriculumApi = {
  list: () => request<{ data: CurriculumEntry[] }>("/api/curriculum").then((res) => res.data),
  create: (input: CurriculumInput) =>
    request("/api/curriculum", { method: "POST", body: JSON.stringify(input) }),
  update: (id: string, input: CurriculumInput) =>
    request(`/api/curriculum/${id}`, { method: "PUT", body: JSON.stringify(input) }),
  remove: (id: string) => request(`/api/curriculum/${id}`, { method: "DELETE" }),
};
