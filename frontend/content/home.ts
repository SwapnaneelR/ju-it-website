export interface Announcement {
  id: string;
  date: string;
  title: string;
  category: string;
  href: string;
  isNew?: boolean;
}

export interface AchievementStat {
  id: string;
  value: string;
  label: string;
}

export interface AchievementHighlight {
  id: string;
  tag: string;
  title: string;
  description: string;
}

export interface Recruiter {
  id: string;
  name: string;
  logoSrc: string | null;
}

export const announcements: Announcement[] = [
  {
    id: "notice-01",
    date: "2026-11-28",
    title: "Add the title of the latest departmental notice",
    category: "Notice",
    href: "/notices",
    isNew: true,
  },
  {
    id: "notice-02",
    date: "2026-11-24",
    title: "Placement drive schedule — add details here",
    category: "Placement",
    href: "/placements",
  },
  {
    id: "notice-03",
    date: "2026-11-18",
    title: "Guest lecture and seminar information goes here",
    category: "Event",
    href: "/notices",
  },
  {
    id: "notice-04",
    date: "2026-11-10",
    title: "Academic calendar and registration update placeholder",
    category: "Academics",
    href: "/notices",
  },
];

export const achievementStats: AchievementStat[] = [
  { id: "stat-01", value: "—", label: "Add placement rate" },
  { id: "stat-02", value: "—", label: "Add offers received" },
  { id: "stat-03", value: "—", label: "Add research output" },
  { id: "stat-04", value: "—", label: "Add industry partners" },
];

export const achievementHighlights: AchievementHighlight[] = [
  {
    id: "highlight-01",
    tag: "Achievement 01",
    title: "Add a flagship student achievement",
    description:
      "Use this card for a competition win, publication, patent, or department milestone.",
  },
  {
    id: "highlight-02",
    tag: "Placement 02",
    title: "Add a placement highlight",
    description:
      "Mention a top recruiter, package, or placement trend once the data is confirmed.",
  },
  {
    id: "highlight-03",
    tag: "Research 03",
    title: "Add a research highlight",
    description:
      "Describe a lab, grant, collaboration, or project that defines the department.",
  },
];

export const recruiters: Recruiter[] = [
  { id: "recruiter-01", name: "Recruiter 01", logoSrc: null },
  { id: "recruiter-02", name: "Recruiter 02", logoSrc: null },
  { id: "recruiter-03", name: "Recruiter 03", logoSrc: null },
  { id: "recruiter-04", name: "Recruiter 04", logoSrc: null },
  { id: "recruiter-05", name: "Recruiter 05", logoSrc: null },
  { id: "recruiter-06", name: "Recruiter 06", logoSrc: null },
];
