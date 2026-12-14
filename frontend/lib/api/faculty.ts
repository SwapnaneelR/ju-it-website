import { request } from "./client";

export type FacultyCategory = "faculty" | "staff" | "ex_faculty";

export interface Faculty {
  id: string;
  name: string;
  designation: string | null;
  email: string | null;
  qualification: string | null;
  category: FacultyCategory;
  photo_url: string | null;
  relevant_links: {
    ieee_explore: string | null;
    dblp: string | null;
    google_scholar: string | null;
  };
  created_at: string;
  updated_at: string;
}

export interface FacultyInput {
  name: string;
  designation?: string | null;
  email?: string | null;
  qualification?: string | null;
  category: FacultyCategory;
  photo_url?: string | null;
  relevant_links?: {
    ieee_explore?: string | null;
    dblp?: string | null;
    google_scholar?: string | null;
  };
}

export const facultyApi = {
  list: (category?: FacultyCategory) => {
    const qs = category ? `?category=${category}` : "";
    return request<{ success: true; data: Faculty[] }>(`/api/faculty${qs}`);
  },
  get: (id: string) =>
    request<{ success: true; data: Faculty }>(`/api/faculty/${id}`),
  create: (data: FacultyInput) =>
    request<{ success: true; data: Faculty }>("/api/faculty", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: Partial<FacultyInput>) =>
    request<{ success: true; data: Faculty }>(`/api/faculty/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  remove: (id: string) =>
    request<{ success: true; message: string }>(`/api/faculty/${id}`, {
      method: "DELETE",
    }),
};
