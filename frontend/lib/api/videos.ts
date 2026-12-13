import { request } from "./client";

export interface VideoLecture {
  id: string;
  subject: string;
  title: string;
  /** YYYY-MM-DD */
  date: string | null;
  url: string;
}

export interface VideoInput {
  subject: string;
  title: string;
  url: string;
  date: string;
}

export const videosApi = {
  list: () => request<{ data: VideoLecture[] }>("/api/videos").then((res) => res.data),
  create: (input: VideoInput) => request("/api/videos", { method: "POST", body: JSON.stringify(input) }),
  update: (id: string, input: VideoInput) =>
    request(`/api/videos/${id}`, { method: "PUT", body: JSON.stringify(input) }),
  remove: (id: string) => request(`/api/videos/${id}`, { method: "DELETE" }),
};
