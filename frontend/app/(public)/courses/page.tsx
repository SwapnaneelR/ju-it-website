import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CoursePage } from "@/components/features/courses/CoursePage";
import { CurriculumDownloads } from "@/components/features/courses/CurriculumDownloads";
import { COURSE_LINKS } from "@/config/courses";

export const metadata: Metadata = {
  title: "Course & Curriculum",
  description:
    "Programmes, curriculum and facilities of the Department of Information Technology, Jadavpur University.",
};

export default function CoursesPage() {
  return (
    <CoursePage eyebrow="Academics" title="Course & Curriculum">
      <CurriculumDownloads />

      <ul className="mt-16 grid gap-5 md:grid-cols-2">
        {COURSE_LINKS.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group flex h-full items-start justify-between gap-6 rounded-card border border-line-glass bg-surface-alt p-8 transition duration-300 ease-out-expo hover:-translate-y-1 hover:border-line-glass-hover"
            >
              <span>
                <span className="block font-heading text-[1.5rem] font-light uppercase">
                  {item.label}
                </span>
                <span className="mt-3 block text-fg-3">{item.summary}</span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-5 shrink-0 text-fg-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
              />
            </Link>
          </li>
        ))}
      </ul>
    </CoursePage>
  );
}
