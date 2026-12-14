export interface Announcement {
  id: string;
  date: string;
  title: string;
  category: string;
  href: string;
  isNew?: boolean;
}

export interface ImportantLink {
  id: string;
  title: string;
  href: string;
  external?: boolean;
}

export interface Recruiter {
  id: string;
  name: string;
  logoSrc: string | null;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

export interface HodMessageContent {
  heading: string;
  paragraphs: string[];
}

export interface VisionMissionContent {
  visionHeading: string;
  visionText: string;
  missionHeading: string;
  missionItems: string[];
}

export const hodMessage: HodMessageContent = {
  heading: "Message from HOD",
  paragraphs: [
    "Here in Information Technology Department at Jadavpur University we are dedicated to creating a vibrant and supportive environment that nurtures innovation, critical thinking, and a commitment to excellence. Our curriculum is designed to bridge the gap between theoretical foundations and practical applications, ensuring our students are not only well-versed in core IT concepts but also equipped with the skills required to address real-world challenges.",
    "Our department takes pride in its culture of collaboration, where students, faculty, and industry partners work closely to push the boundaries of knowledge and technology. We emphasize the importance of lifelong learning, adaptability, and ethical responsibility, preparing our students to lead and succeed in a rapidly evolving technological landscape. As we uphold Jadavpur University’s legacy of academic excellence, we are committed to developing future IT leaders who will contribute positively to society and drive forward the frontiers of technology.",
  ],
};

export const visionMission: VisionMissionContent = {
  visionHeading: "Vision",
  visionText:
    "To provide young undergraduate and postgraduate students a responsive research environment and quality education in Information Technology to contribute in education, industry and society at large.",
  missionHeading: "Mission",
  missionItems: [
    "M1: To nurture and strengthen professional potential of undergraduate and postgraduate students to the highest level.",
    "M2: To provide international standard infrastructure for quality teaching, research and development in Information Technology.",
    "M3: To undertake research challenges to explore new vistas of Information and Communication Technology for sustainable development in a value-based society.",
    "M4: To encourage teamwork for undertaking real life and global challenges.",
  ],
};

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

export const importantLinks: ImportantLink[] = [
  {
    id: "link-01",
    title: "Jadavpur University Website",
    href: "https://jadavpuruniversity.in",
    external: true
  },
  {
    id: "link-02",
    title: "Jadavpur University Management System",
    href: "http://juadmission.jdvu.ac.in/jums_exam",
    external: true
  },
];

export const recruiters: Recruiter[] = [
  { id: "recruiter-01", name: "Google", logoSrc: "/recruiters/google.png" },
  { id: "recruiter-02", name: "Amazon", logoSrc: "/recruiters/amazon.webp" },
  { id: "recruiter-03", name: "DE Shaw and Co", logoSrc: "/recruiters/deshaw.png" },
  { id: "recruiter-04", name: "Visa", logoSrc: "/recruiters/visa.png" },
  { id: "recruiter-05", name: "Cohesity", logoSrc: "/recruiters/cohesity.png" },
  { id: "recruiter-06", name: "JP Morgan Chase", logoSrc: "/recruiters/jpmc.jpg" },
  { id: "recruiter-07", name: "Wells Fargo", logoSrc: "/recruiters/wellsfargo.webp" },
  { id: "recruiter-08", name: "Airbus", logoSrc: "/recruiters/airbus.png" },
  { id: "recruiter-09", name: "Tech Mahindra", logoSrc: "/recruiters/techm.webp" },
  { id: "recruiter-10", name: "IDFC", logoSrc: "/recruiters/idfc.png" }
];

export const galleryImages: GalleryImage[] = [
  {
  id: "1",
  src: "/gallery/photo1.jpeg",
  alt: "Gallery Photo"
},
{
  id: "2",
  src: "/gallery/photo2.jpeg",
  alt: "Gallery Photo"
},
{
  id: "3",
  src: "/gallery/photo3.jpeg",
  alt: "Gallery Photo"
},
{
  id: "4",
  src: "/gallery/photo4.jpeg",
  alt: "Gallery Photo"
},
{
  id: "5",
  src: "/gallery/photo5.jpeg",
  alt: "Gallery Photo"
},
{
  id: "6",
  src: "/gallery/photo6.jpeg",
  alt: "Gallery Photo"
},
{
  id: "7",
  src: "/gallery/photo7.jpeg",
  alt: "Gallery Photo"
},
{
  id: "8",
  src: "/gallery/photo8.jpeg",
  alt: "Gallery Photo"
},
{
  id: "9",
  src: "/gallery/photo9.jpeg",
  alt: "Gallery Photo"
},
{
  id: "10",
  src: "/gallery/photo10.jpg",
  alt: "Gallery Photo"
},
];
