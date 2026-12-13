// The "Course & Curriculum" section: drives both the menu and the /courses overview.
export const COURSE_LINKS = [
  { label: "PG Program", href: "/courses/pg", summary: "Profile, programme history, objectives and outcomes." },
  { label: "UG Program", href: "/courses/ug", summary: "Profile, programme history, objectives and outcomes." },
  { label: "Infrastructure", href: "/courses/infrastructure", summary: "Laboratories, equipment and facilities." },
  { label: "Video Lectures", href: "/courses/video-lectures", summary: "Recorded lectures, grouped by subject." },
] as const;

// Syllabus and curriculum downloads. To publish a file, replace its `null`
// with the file's URL; the button on /courses becomes active.
export type CurriculumRow = {
  years: string;
  syllabus: string | null;
  curriculum: string | null;
};

export const CURRICULUM: { program: string; name: string; rows: CurriculumRow[] }[] = [
  {
    program: "UG",
    name: "Undergraduate",
    rows: [
      { years: "2019–2024", syllabus: null, curriculum: null },
      { years: "2014–2019", syllabus: null, curriculum: null },
    ],
  },
  {
    program: "PG",
    name: "Postgraduate",
    rows: [
      { years: "2024–2026", syllabus: null, curriculum: null },
      { years: "2021–2024", syllabus: null, curriculum: null },
      { years: "2019–2021", syllabus: null, curriculum: null },
    ],
  },
];
