import { Suspense } from "react";
import { Hero } from "@/components/features/home/Hero";
import { Announcements } from "@/components/features/home/Announcements";
import { ImportantLinks } from "@/components/features/home/ImportantLinks";
import { AboutDepartment } from "@/components/features/home/AboutDepartment";
import { HodVisionMission } from "@/components/features/home/HodVisionMission";
import { Recruiters } from "@/components/features/home/Recruiters";
import { Gallery } from "@/components/features/home/Gallery";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <AboutDepartment />
      <Suspense fallback={null}>
        <Announcements />
      </Suspense>
      <HodVisionMission />
      <Recruiters />
      <Gallery />
      <ImportantLinks />
    </main>
  );
}
