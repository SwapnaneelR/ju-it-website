export interface Club {
  id: string;
  name: string;
  tagline: string;
  /** Path under `public/` (e.g. "/clubs/club-1.png") or remote image URL. */
  logo?: string;
  websiteUrl: string;
  socials: {
    linkedin?: string;
    instagram?: string;
    youtube?: string;
  };
}

export const CLUBS: readonly Club[] = [
  {
    id: "ccjusl",
    name: "Code Club JUSL",
    tagline: "Departmental technical and developer community at JU IT.",
    websiteUrl: "https://www.codeclubjusl.in",
    logo: "/club-logos/ccjusl.webp",
    socials: {
      linkedin: "https://www.linkedin.com/company/codeclub-jusl",
      instagram: "https://www.instagram.com/jusl_codeclub",
      youtube: "https://www.youtube.com/@codeclubjusl"
    },
  },
  {
    id: "acm-ju",
    name: "ACM JU Student Chapter",
    tagline: "Student society fostering innovation, design, and collaboration.",
    websiteUrl: "https://acm-ju.vercel.app",
    logo: "/club-logos/acm.jpg",
    socials: {
      linkedin: "https://www.linkedin.com/company/jadavpur-university-acm-student-chapter",
      instagram: "https://www.instagram.com/acm.ju",
    },
  },
];
