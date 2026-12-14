import Link from "next/link";
import { SocialIcon } from "@/components/ui/SocialIcon";
import type { SocialIconName } from "@/components/ui/SocialIcon";
import { SITE_EMAIL, SITE_SOCIALS, SITE_CONTACTS } from "@/config/site";

const eyebrow = "Send us a mail";
const email = SITE_EMAIL;
const contacts = SITE_CONTACTS;
const socialEyebrow = "Socials";
const socials = SITE_SOCIALS;
const quickLinks = [
  { label: "Courses", href: "/courses" },
  { label: "Faculty", href: "/faculty" },
  { label: "Notices", href: "/notices" },
  { label: "Events", href: "/events" },
  { label: "Placements", href: "/placements" },
];
const socialHoverClasses: Record<SocialIconName, string> = {
  instagram: "hover:text-[#e1306c]",
  facebook: "hover:text-[#1877f2]",
  x: "hover:text-contrast-fg",
  linkedin: "hover:text-[#0a66c2]",
  youtube: "hover:text-[#0a66c2]",
};
const eyebrowClass =
  "font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-contrast-muted";

export function SiteFooter() {
  return (
    <footer className="bg-contrast font-heading font-light text-contrast-fg">
      <div className="grid lg:grid-cols-[1fr_40%]">
        {/* Left: info */}
        <div className="px-[var(--gutter)] py-[6vh]">
          <div className="mx-auto max-w-page lg:max-w-none">
            <div className="grid gap-10 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <p className={eyebrowClass}>{eyebrow}</p>
                <a
                  href={`mailto:${email}`}
                  className="mt-2 inline-block w-fit origin-left border-b border-contrast text-[clamp(1.1rem,2vw,1.75rem)] leading-[1.05] tracking-[-0.02em] transition-transform duration-[400ms] ease-out-expo hover:scale-[1.025]"
                >
                  {email}
                </a>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {contacts.map((contact) => (
                    <div key={`${contact.name}-${contact.email}`}>
                      <p className="text-[1rem] font-normal">{contact.name}</p>
                      <p className="mt-1 text-[0.9rem] font-light text-contrast-muted">
                        {contact.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className={eyebrowClass}>Quick Links</p>
                <ul className="mt-4 flex flex-col gap-x-6 gap-y-2">
                  {quickLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[0.9rem] font-normal text-contrast-soft underline decoration-1 underline-offset-4 transition-colors hover:text-accent-red-soft"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <p className={eyebrowClass}>{socialEyebrow}</p>
              <ul className="mt-4 flex items-center gap-2">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      aria-label={social.label}
                      className={`flex size-11 items-center justify-center text-contrast-soft transition-colors hover:bg-contrast/10 ${socialHoverClasses[social.icon]}`}
                    >
                      <SocialIcon icon={social.icon} className="size-8" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom bar */}
            <div className="mt-8 flex items-center justify-between border-t border-contrast/10 pt-6">
              <p className="text-[0.68rem] font-light tracking-wider text-contrast-muted uppercase">
                © 2026 Department of Information Technology, Jadavpur University
              </p>
              <Link
                href="/admin"
                className="text-[0.65rem] font-light tracking-widest text-contrast-muted/40 uppercase transition-colors hover:text-contrast-muted"
              >
                Admin
              </Link>
            </div>
          </div>
        </div>

        {/* Right: map */}
        <div className="m-6 border-l border-contrast/10 lg:min-h-[360px]">
          <iframe
            title="Department Location"
            src="https://maps.google.com/maps?q=LB+Block+Sector+III+Salt+Lake+City+Kolkata+700106&output=embed&z=16"
            width="100%"
            height="100%"
            style={{ border: 0, display: "block", minHeight: "280px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </footer>
  );
}
