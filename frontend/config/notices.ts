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
