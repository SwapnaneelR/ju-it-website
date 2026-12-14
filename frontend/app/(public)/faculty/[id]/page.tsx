"use client";

import { Suspense, useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  api,
  type Faculty,
  type TeacherProfile,
  type Publication,
} from "@/lib/api";
import {
  Mail, ArrowLeft, ExternalLink, BookOpen, GraduationCap,
  FileText, Trophy, User,
} from "lucide-react";

const DUMMY_PROFILE: TeacherProfile = {
  id: "demo",
  facultyId: "demo",
  adminId: "demo",
  bio: "Dr. Mondal is an Associate Professor in the Department of Information Technology at Jadavpur University. His research spans knowledge graphs, semantic web technologies, and information extraction from unstructured data. He has over 15 years of teaching and research experience and has supervised numerous Ph.D. and M.Tech. students.",
  research_interests: ["Knowledge Graphs", "Semantic Web", "Information Extraction", "Natural Language Processing", "Machine Learning"],
  publications: [
    {
      id: "p1",
      title: "CARE: Corpus Augmented Retrieval for Entity Disambiguation over Knowledge Graphs",
      authors: "K.C. Mondal, S. Roy, A. Bhattacharya",
      venue: "IEEE Transactions on Knowledge and Data Engineering",
      year: 2023,
      url: null,
      type: "journal",
    },
    {
      id: "p2",
      title: "Temporal Knowledge Graph Completion Using Box Embeddings",
      authors: "K.C. Mondal, P. Das",
      venue: "AAAI Conference on Artificial Intelligence",
      year: 2022,
      url: null,
      type: "conference",
    },
    {
      id: "p3",
      title: "Graph-based Feature Extraction for Relation Classification in Biomedical Text",
      authors: "K.C. Mondal, R. Ghosh, S. Naskar",
      venue: "Journal of Biomedical Informatics",
      year: 2021,
      url: null,
      type: "journal",
    },
    {
      id: "p4",
      title: "Foundations of Knowledge Representation and Reasoning",
      authors: "K.C. Mondal",
      venue: "Springer",
      year: 2020,
      url: null,
      type: "book",
    },
  ],
  study_materials: [
    {
      id: "m1",
      title: "Database Management Systems — Lecture Notes",
      description: "Complete lecture notes covering relational algebra, SQL, normalisation, and transaction management.",
      subject: "DBMS",
      file_url: null,
      external_url: null,
      year: 2024,
    },
    {
      id: "m2",
      title: "Knowledge Representation & Reasoning — Slides",
      description: "Slides covering propositional logic, first-order logic, description logics, and OWL.",
      subject: "KRR",
      file_url: null,
      external_url: null,
      year: 2024,
    },
    {
      id: "m3",
      title: "Data Structures — Assignment Set",
      description: "Problem sets on arrays, linked lists, trees, graphs, and dynamic programming.",
      subject: "Data Structures",
      file_url: null,
      external_url: null,
      year: 2023,
    },
  ],
  courses_taught: [
    { id: "c1", name: "Database Management Systems", code: "IT401", semester: "Even 2024" },
    { id: "c2", name: "Knowledge Representation & Reasoning", code: "IT601", semester: "Odd 2024" },
    { id: "c3", name: "Data Structures & Algorithms", code: "IT201", semester: "Even 2023" },
    { id: "c4", name: "Introduction to Artificial Intelligence", code: "IT501", semester: "Odd 2023" },
  ],
  awards: [
    { id: "a1", title: "Best Paper Award — ICDCIT 2022", year: 2022, description: "International Conference on Distributed Computing & Internet Technology" },
    { id: "a2", title: "DST-SERB Early Career Research Award", year: 2019, description: "Department of Science & Technology, Government of India" },
    { id: "a3", title: "DAAD Fellowship for Research Collaboration", year: 2017, description: "German Academic Exchange Service" },
  ],
  created_at: "",
  updated_at: "",
};

const PUB_TYPE_LABEL: Record<string, string> = {
  journal: "Journal",
  conference: "Conference",
  book: "Book",
  other: "Other",
};

const PUB_TYPE_BADGE: Record<string, string> = {
  journal: "bg-accent-cyan/10 text-accent-cyan",
  conference: "bg-accent-green/10 text-accent-green",
  book: "bg-amber-400/10 text-amber-400",
  other: "bg-surface-3 text-fg-muted",
};

function FacultyProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [faculty, setFaculty] = useState<Faculty | null>(null);
  const [profile, setProfile] = useState<TeacherProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError("");

    api.faculty
      .get(id)
      .then((res) => {
        setFaculty(res.data);
        setProfile(DUMMY_PROFILE);
      })
      .catch(() => setError("Faculty member not found."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <main id="main" className="min-h-screen pt-(--nav-h)">
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-line-strong border-t-accent-cyan" />
        </div>
      </main>
    );
  }

  if (error || !faculty) {
    return (
      <main id="main" className="min-h-screen pt-(--nav-h)">
        <div className="mx-auto max-w-page px-(--gutter) py-20 text-center">
          <p className="font-body text-small text-fg-muted">{error || "Faculty member not found."}</p>
          <Link href="/faculty" className="mt-4 inline-flex items-center gap-2 font-heading text-[0.78rem] text-accent-cyan hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Faculty
          </Link>
        </div>
      </main>
    );
  }

  const { google_scholar, ieee_explore, dblp } = faculty.relevant_links;
  const externalLinks = [
    { label: "Google Scholar", href: google_scholar, icon: "/icons/google-scholar.png" },
    { label: "IEEE Xplore", href: ieee_explore, icon: "/icons/ieee-xplore.png" },
    { label: "DBLP", href: dblp, icon: "/icons/dblp.png" },
  ].filter((l): l is { label: string; href: string; icon: string } => Boolean(l.href));

  const sortedPubs = profile
    ? [...profile.publications].sort((a, b) => (b.year ?? 0) - (a.year ?? 0))
    : [];

  return (
    <main id="main" className="min-h-screen pt-(--nav-h)">
      <div className="mx-auto max-w-page px-(--gutter) py-[clamp(3rem,8vh,6rem)]">

        {/* Back */}
        <Link
          href="/faculty"
          className="mb-8 inline-flex items-center gap-2 font-heading text-[0.75rem] font-medium uppercase tracking-wide text-fg-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Faculty &amp; Staff
        </Link>

        {/* Hero */}
        <div className="mb-12 flex flex-col gap-8 border-b border-line pb-10 sm:flex-row sm:items-start">
          <div className="relative h-40 w-40 shrink-0 overflow-hidden border border-line bg-surface-2">
            <div className="absolute inset-0 flex items-center justify-center">
              <User aria-hidden="true" className="size-16 text-fg-ghost" />
            </div>
            {faculty.photo_url && (
              <img
                src={faculty.photo_url}
                alt={faculty.name}
                referrerPolicy="no-referrer"
                className="relative h-full w-full object-cover object-top"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
            )}
          </div>

          <div className="flex-1">
            <p className="mb-2 font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-fg-muted">
              Department of Information Technology
            </p>
            <h1 className="font-heading text-h1 font-light uppercase leading-none tracking-tight">
              {faculty.name}
            </h1>
            {faculty.designation && (
              <p className="mt-2 text-[0.85rem] uppercase tracking-wide text-fg-muted">
                {faculty.designation}
              </p>
            )}
            {faculty.qualification && (
              <p className="mt-2 font-body text-small text-fg-3">{faculty.qualification}</p>
            )}
            {faculty.email && (
              <a
                href={`mailto:${faculty.email}`}
                className="mt-3 inline-flex items-center gap-2 font-body text-small text-fg-1 hover:text-accent-red-soft"
              >
                <Mail aria-hidden="true" className="size-4 shrink-0 text-accent-cyan" />
                {faculty.email}
              </a>
            )}
            {externalLinks.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {externalLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={link.label}
                      aria-label={`${faculty.name} on ${link.label}`}
                      className="flex h-10 min-w-10 items-center justify-center border border-line-strong bg-bg transition hover:-translate-y-0.5 hover:border-line-hover hover:bg-surface-3"
                    >
                      <img src={link.icon} alt="" className="mx-2.5 h-5 w-auto" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Teacher Profile Sections */}
        {profile ? (
          <div className="space-y-14">
            {/* Bio */}
            {profile.bio && (
              <Section icon={FileText} title="About">
                <p className="font-body text-[0.95rem] leading-relaxed text-fg-2 max-w-3xl whitespace-pre-line">
                  {profile.bio}
                </p>
              </Section>
            )}

            {/* Research Interests */}
            {profile.research_interests.length > 0 && (
              <Section icon={BookOpen} title="Research Interests">
                <ul className="flex flex-wrap gap-2">
                  {profile.research_interests.map((interest) => (
                    <li
                      key={interest}
                      className="rounded-full border border-line bg-surface-2 px-3.5 py-1.5 font-heading text-[0.75rem] font-medium tracking-wide text-fg-2"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {/* Publications */}
            {sortedPubs.length > 0 && (
              <Section icon={BookOpen} title="Publications">
                <ul className="space-y-4">
                  {sortedPubs.map((pub) => (
                    <PublicationItem key={pub.id} pub={pub} />
                  ))}
                </ul>
              </Section>
            )}

            {/* Study Materials */}
            {profile.study_materials.length > 0 && (
              <Section icon={GraduationCap} title="Study Materials">
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {profile.study_materials.map((mat) => (
                    <li key={mat.id} className="flex flex-col border border-line bg-surface-1 p-4">
                      <p className="font-body text-small font-medium text-fg">{mat.title}</p>
                      {mat.subject && (
                        <p className="mt-0.5 text-[0.72rem] uppercase tracking-wide text-fg-muted">
                          {mat.subject}{mat.year ? ` · ${mat.year}` : ""}
                        </p>
                      )}
                      {mat.description && (
                        <p className="mt-1.5 font-body text-[0.82rem] text-fg-3">{mat.description}</p>
                      )}
                      <div className="mt-auto flex flex-wrap gap-3 pt-3">
                        {mat.file_url && (
                          <a href={mat.file_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[0.72rem] text-accent-cyan hover:underline">
                            <ExternalLink className="h-3 w-3" /> Download
                          </a>
                        )}
                        {mat.external_url && (
                          <a href={mat.external_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[0.72rem] text-accent-cyan hover:underline">
                            <ExternalLink className="h-3 w-3" /> Link
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {/* Courses */}
            {profile.courses_taught.length > 0 && (
              <Section icon={GraduationCap} title="Courses Taught">
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {profile.courses_taught.map((course) => (
                    <li key={course.id} className="border border-line bg-surface-1 px-4 py-3">
                      <p className="font-body text-small font-medium text-fg">{course.name}</p>
                      {(course.code || course.semester) && (
                        <p className="mt-0.5 text-[0.72rem] text-fg-muted">
                          {[course.code, course.semester].filter(Boolean).join(" · ")}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {/* Awards */}
            {profile.awards.length > 0 && (
              <Section icon={Trophy} title="Awards &amp; Honours">
                <ul className="space-y-3">
                  {profile.awards.map((award) => (
                    <li key={award.id} className="flex items-start gap-3">
                      <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                      <div>
                        <p className="font-body text-small font-medium text-fg">{award.title}</p>
                        {(award.year || award.description) && (
                          <p className="mt-0.5 text-[0.78rem] text-fg-muted">
                            {[award.year, award.description].filter(Boolean).join(" · ")}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </Section>
            )}
          </div>
        ) : (
          <p className="font-body text-small text-fg-ghost">
            Detailed profile not available for this faculty member yet.
          </p>
        )}
      </div>
    </main>
  );
}

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-5 flex items-center gap-3 border-b border-line pb-3">
        <Icon aria-hidden="true" className="size-4 text-accent-cyan" />
        <h2
          className="font-heading text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-fg-muted"
          dangerouslySetInnerHTML={{ __html: title }}
        />
      </div>
      {children}
    </section>
  );
}

function PublicationItem({ pub }: { pub: Publication }) {
  return (
    <li className="flex gap-4 border-b border-line-faint pb-4 last:border-0 last:pb-0">
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <span className={`rounded-full px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider ${PUB_TYPE_BADGE[pub.type] ?? ""}`}>
            {PUB_TYPE_LABEL[pub.type] ?? pub.type}
          </span>
          {pub.year && <span className="text-[0.72rem] text-fg-muted">{pub.year}</span>}
        </div>
        <p className="font-body text-[0.9rem] font-medium text-fg leading-snug">{pub.title}</p>
        <p className="mt-0.5 font-body text-[0.78rem] text-fg-muted">{pub.authors}</p>
        {pub.venue && <p className="mt-0.5 font-body text-[0.72rem] italic text-fg-ghost">{pub.venue}</p>}
      </div>
      {pub.url && (
        <a
          href={pub.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View publication"
          className="shrink-0 flex h-8 w-8 items-center justify-center border border-line text-fg-ghost transition hover:border-accent-cyan hover:text-accent-cyan"
        >
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}
    </li>
  );
}

export default function Page() {
  return (
    <Suspense>
      <FacultyProfilePage />
    </Suspense>
  );
}
