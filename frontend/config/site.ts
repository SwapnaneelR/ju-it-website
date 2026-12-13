import type { SocialIconName } from "@/components/ui/SocialIcon";

export const SITE_EMAIL = "hodit@jadavpuruniversity.in";

export const SITE_SOCIALS: { label: string; href: string; icon: SocialIconName }[] = [
  { label: "Facebook", href: "https://www.facebook.com/infotechju/", icon: "facebook" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ju-it/", icon: "linkedin" },
];

export const SITE_CONTACTS: { name: string; role: string; email: string }[] = [
  { name: "Head of Department", role: "Department of Information Technology", email: SITE_EMAIL },
];
