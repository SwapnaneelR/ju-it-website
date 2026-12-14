import Image from "next/image";
import { SocialIcon } from "@/components/ui/SocialIcon";
import type { Club } from "@/config/clubs";

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

export function ClubCard({ club }: { club: Club }) {
  const socialLinks = [
    club.socials.linkedin
      ? {
        key: "linkedin" as const,
        label: `${club.name} on LinkedIn`,
        href: club.socials.linkedin,
      }
      : null,
    club.socials.instagram
      ? {
        key: "instagram" as const,
        label: `${club.name} on Instagram`,
        href: club.socials.instagram,
      }
      : null,
    club.socials.youtube
      ? {
        key: "youtube" as const,
        label: `${club.name} on Youtube`,
        href: club.socials.youtube,
      }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <article className="group relative flex flex-col overflow-hidden border border-line bg-surface-1 transition duration-300 ease-out-expo hover:-translate-y-1 hover:border-line-hover hover:shadow-[0_12px_32px_rgba(0,0,0,.7)]">
      <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden border-b border-line bg-bg p-8">
        {club.logo ? (
          <Image
            src={club.logo}
            alt={`${club.name} logo`}
            fill
            sizes="(max-width: 992px) 100vw, 50vw"
            className="object-contain p-8 transition-transform duration-300 ease-out-expo group-hover:scale-[1.03]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex size-24 items-center justify-center border border-line-strong bg-surface-2 font-heading text-h2 font-light uppercase tracking-[0.08em] text-fg-dim transition-colors duration-300 group-hover:border-line-hover group-hover:text-fg-2"
          >
            {getInitials(club.name)}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h2 className="font-heading text-h3 font-semibold tracking-[-0.01em] text-fg transition-colors duration-200 group-hover:text-accent-cyan">
          {club.name}
        </h2>

        <p className="mt-2.5 max-w-prose font-body text-small leading-[1.65] text-fg-3">
          {club.tagline}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-line-faint pt-6">
          <a
            href={club.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex min-h-11 items-center gap-1.5 font-heading text-[1rem] font-semibold tracking-[0.12em] text-fg underline decoration-1 underline-offset-4 transition-colors hover:text-fg-2"
          >
            <span>{club.websiteUrl}</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 ease-out-expo group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            >
              ↗
            </span>
          </a>

          {socialLinks.length > 0 && (
            <ul className="flex items-center gap-2.5" aria-label={`${club.name} socials`}>
              {socialLinks.map((social) => (
                <li key={social.key}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex size-11 items-center justify-center border border-line-strong bg-bg text-fg-muted transition-all duration-200 ease-out-expo hover:-translate-y-0.5 hover:border-contrast hover:bg-contrast hover:text-contrast-fg"
                  >
                    <SocialIcon icon={social.key} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
