import type { Metadata } from "next";
import { MagazineReader } from "@/components/features/magazine/MagazineReader";
import { MAGAZINE_SUBTITLE, MAGAZINE_TITLE } from "@/config/magazine";

export const metadata: Metadata = {
  title: `${MAGAZINE_TITLE} | Magazine`,
  description: MAGAZINE_SUBTITLE,
};

export default function MagazinePage() {
  return (
    <main id="main" className="pt-(--nav-h)">
      <MagazineReader />
    </main>
  );
}
