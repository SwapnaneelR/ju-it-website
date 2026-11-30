import { Suspense } from "react";
import { Hero } from "@/components/pages/home/Hero";
import { Announcements } from "@/components/pages/home/Announcements";
import { AboutDepartment } from "@/components/pages/home/AboutDepartment";
import { Achievements } from "@/components/pages/home/Achievements";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Suspense fallback={null}>
        <Announcements />
      </Suspense>
      <Announcements />
      <AboutDepartment />
      <Achievements />
    </main>
  );
}
