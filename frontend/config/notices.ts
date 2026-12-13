export const NOTICE_CATEGORIES = [
  "Examination",
  "Placement",
  "Internship",
  "Academic",
  "Holiday",
  "Events",
  "General",
] as const;

export type NoticeCategory = (typeof NOTICE_CATEGORIES)[number];

export const FILTER_CATEGORIES = ["All", ...NOTICE_CATEGORIES] as const;
export type FilterCategory = (typeof FILTER_CATEGORIES)[number];

export const NOTICE_EXPIRY_OPTIONS = [
  { label: "7 days",  value: "7" },
  { label: "15 days", value: "15" },
  { label: "30 days", value: "30" },
  { label: "90 days", value: "90" },
  { label: "Custom",  value: "custom" },
  { label: "Never",   value: "never" },
] as const;

export type ExpiryOptionValue = (typeof NOTICE_EXPIRY_OPTIONS)[number]["value"];

export function computeExpiresAt(option: string, customDate: string): string {
  if (option === "never") return "never";
  if (option === "custom") return customDate;
  const d = new Date();
  d.setDate(d.getDate() + parseInt(option, 10));
  return d.toISOString();
}

// Keep in step with the backend: utils/attachment.ts and MAX_FILE_SIZE_MB.
export const ATTACHMENT_MAX_MB = 20;
export const ATTACHMENT_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
};

/** The file's type, falling back to its extension when the browser has none. */
export function attachmentMimeType(file: File): string | null {
  if (Object.values(ATTACHMENT_TYPES).includes(file.type)) return file.type;
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  return file.type ? null : (ATTACHMENT_TYPES[extension] ?? null);
}
