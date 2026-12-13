import { Suspense } from "react";
import { Hero } from "@/components/features/home/Hero";
import { Announcements } from "@/components/features/home/Announcements";
import { AboutDepartment } from "@/components/features/home/AboutDepartment";
import { Achievements } from "@/components/features/home/Achievements";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Suspense fallback={null}>
        <Announcements />
      </Suspense>
      <AboutDepartment />
      <Achievements />
    </main>
  );
}
