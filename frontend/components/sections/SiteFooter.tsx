import Link from "next/link";
import { SocialIcon } from "@/components/ui/SocialIcon";
import type { SocialIconName } from "@/components/ui/SocialIcon";
import { CurrentYear } from "@/components/ui/CurrentYear";

const eyebrow = "Send us a mail";
const email = "department@example.edu";
const contacts = [
  {
    name: "Add contact name",
    role: "Placeholder point of contact",
    email,
  },
];
const socialEyebrow = "Socials";
const socials: { label: string; href: string; icon: SocialIconName }[] = [
  { label: "Instagram", href: "#", icon: "instagram" },
  { label: "Facebook", href: "#", icon: "facebook" },
  { label: "X", href: "#", icon: "x" },
  { label: "LinkedIn", href: "#", icon: "linkedin" },
];
const socialHoverClasses: Record<SocialIconName, string> = {
  instagram: "hover:text-[#e1306c]",
  facebook: "hover:text-[#1877f2]",
  x: "hover:text-black",
  linkedin: "hover:text-[#0a66c2]",
};

export function SiteFooter() {
  return (
    <footer className="bg-white px-[var(--gutter)] pb-[6vh] pt-[10vh] font-heading font-light text-ink">
      <div className="mx-auto max-w-page">
        <p className="font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-ink-muted">
          {eyebrow}
        </p>

        <a
          href={`mailto:${email}`}
          className="mt-6 inline-block w-fit origin-left border-b border-black text-[8vw] leading-[1.05] tracking-[-0.02em] transition-transform duration-[400ms] ease-out-expo hover:scale-[1.025] sm:text-[clamp(2rem,5.5vw,5.5rem)]"
        >
          {email}
        </a>

        <div className="mt-[clamp(3rem,8vh,6rem)] grid gap-8 lg:grid-cols-3">
          {contacts.map((contact) => (
            <div key={`${contact.name}-${contact.email}`}>
              <p className="text-[1rem] font-normal">{contact.name}</p>
              <p className="mt-1 text-[0.9rem] font-light text-ink-muted">
                {contact.role}
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-3 inline-block text-[0.9rem] font-normal text-ink-soft underline decoration-1 underline-offset-4 transition-colors hover:text-accent-red-soft"
              >
                {contact.email}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-[clamp(3rem,8vh,5rem)] border-t border-black/15 pt-8">
          <p className="font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-ink-muted">
            {socialEyebrow}
          </p>
          <ul className="mt-4 flex items-center gap-2">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  aria-label={social.label}
                  className={`flex size-11 items-center justify-center text-ink-soft transition-colors hover:bg-[#f0f0f0] ${socialHoverClasses[social.icon]}`}
                >
                  <SocialIcon icon={social.icon} className="size-8" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex items-center justify-between border-t border-black/10 pt-6">
          <p className="text-[0.68rem] font-light tracking-wider text-ink-muted uppercase">
            © <CurrentYear /> Department of Information Technology, Jadavpur University
          </p>
          <Link
            href="/admin"
            className="text-[0.65rem] font-light tracking-widest text-ink-muted/40 uppercase transition-colors hover:text-ink-muted"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
