// The "Course & Curriculum" section: drives both the menu and the /courses overview.
export const COURSE_LINKS = [
  { label: "PG Program", href: "/courses/pg", summary: "Profile, programme history, objectives and outcomes." },
  { label: "UG Program", href: "/courses/ug", summary: "Profile, programme history, objectives and outcomes." },
  { label: "Infrastructure", href: "/courses/infrastructure", summary: "Laboratories, equipment and facilities." },
  { label: "Video Lectures", href: "/courses/video-lectures", summary: "Recorded lectures, grouped by subject." },
] as const;

// Subjects shown on the video page even before they have a lecture.
export const VIDEO_SUBJECTS = [
  "Database Management Systems",
  "Object-Oriented Analysis and Design",
  "Web Technology",
];
