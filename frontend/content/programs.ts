// Text of the UG and PG programme pages, copied from the previous department site.
import type { Program } from "@/lib/api";

export interface ProgramContent {
  program: Program;
  profile: string[];
  /** Group photo in public/, at its natural size. */
  photo: { src: string; width: number; height: number; alt: string };
  history: { years: string; text: string }[];
  objectives: string[];
  outcomes: string[];
  /** Mission-PEO matrix, one row per PEO and one column per mission; only where the programme publishes one. */
  matrix?: number[][];
}

// Outcomes that both programmes publish.
const SECURITY_OUTCOME =
  "Design and develop secure systems that prevent threats, leveraging the understanding of next-generation networks.";
const DATA_OUTCOME =
  "Apply statistical processes to analyze complex data and extract insights that can support data-driven decision making.";

export const PG_PROGRAM: ProgramContent = {
  program: "PG",
  photo: {
    src: "/courses/pg-group-clean.webp",
    width: 962,
    height: 626,
    alt: "PG students and faculty outside the School of Mobile Computing & Communication",
  },
  profile: [
    "From the date of its proposal, the program was known as the master of software engineering. In the year 2023, the name of the program changed to its new name.",
    "Looking at the current industry and academic demand, the motto and curriculum of the program have changed. Considering the current specialization and curriculum, the department changed its own old software engineering program into the master of information technology.",
  ],
  history: [
    // The old site prints this range as "2024-2023".
    { years: "2023–2024", text: "Latest updates added blockchain, IoT, and quantum computing. Industry-led capstone projects prepare students for evolving IT roles and diverse career paths." },
    { years: "2020–2023", text: "Program focused on industry-readiness with practical courses in DevOps and agile methodologies. Internships became mandatory." },
    { years: "2015–2020", text: "New courses in cloud computing, big data, and machine learning were added. AI and data science became key research areas." },
    { years: "2010–2015", text: "Curriculum expanded to include web development, mobile computing, and cybersecurity. Internships and interdisciplinary projects were introduced." },
    { years: "2005–2010", text: "Program launched, focusing on core computing areas like algorithms and databases, with a strong emphasis on research." },
  ],
  objectives: [
    "An ability to independently carry out research/investigation and development work to solve practical problems.",
    "An ability to write and present a substantial technical report/document.",
    "Students should be able to demonstrate a degree of mastery over the area as per the specialization of the program. The mastery be at a level higher than the requirements in the appropriate bachelor program.",
  ],
  outcomes: [
    SECURITY_OUTCOME,
    DATA_OUTCOME,
    "Design ethical solutions of global challenges by applying intelligent data science & management techniques on suitable modern computational platforms through interdisciplinary collaboration.",
  ],
};

export const UG_PROGRAM: ProgramContent = {
  program: "UG",
  photo: {
    src: "/courses/ug-group.webp",
    width: 806,
    height: 557,
    alt: "UG students and faculty outside the School of Mobile Computing & Communication",
  },
  profile: [
    "From its inception, the program was known as the Bachelor of Computer Science. In 2021, the program was restructured and renamed to its current title to better align with evolving industry standards.",
    "In response to increasing demand from both academia and industry, the program’s objectives and curriculum were revised. Reflecting the latest trends in technology and specialization, the department updated the foundational Bachelor of Computer Science to the Bachelor of Technology in Information and Computer Science.",
  ],
  history: [
    { years: "2023–2024", text: "By 2023, the curriculum incorporated industry projects and internships to enhance practical skills, ensuring graduates are prepared for evolving IT roles." },
    { years: "2018–2023", text: "In 2018, a major update introduced emerging technologies such as cloud computing, AI, and data science, and the program was rebranded as “Bachelor of Technology in Information Technology.”" },
    { years: "2010–2018", text: "In 2010, the curriculum was updated to include web development, cybersecurity, and mobile computing, reflecting technological shifts." },
    { years: "2002–2010", text: "The undergraduate Information Technology program was established in 2002, initially focusing on core computing areas like databases, networking, and software development." },
  ],
  objectives: [
    "Demonstrate recognizable expertise to solve problems in the analysis, design, implementation and evaluation of smart, distributed, and secured software systems.",
    "Engage in the engineering profession globally, by contributing to the ethical, competent, and creative practice of theoretical and practical aspects of intelligent data engineering.",
    "Exhibit sustained learning capability and ability to adapt to a constantly changing field of Information Technology through professional development, and self-learning.",
    "Show leadership qualities and initiative to ethically advance professional and organizational goals through collaboration with others of diverse interdisciplinary backgrounds.",
  ],
  outcomes: [
    SECURITY_OUTCOME,
    DATA_OUTCOME,
    "Integrate knowledge and research skills from various domains of cutting edge technologies to handle real world problems.",
  ],
  matrix: [
    [3, 2, 2, 1],
    [2, 3, 2, 1],
    [2, 2, 3, 1],
    [1, 2, 2, 3],
  ],
};
