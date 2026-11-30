import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

const brandName = "JU IT";
const brandAlt = "JU IT — Department of Information Technology";
const logoSrc: string = "/ju-logo.webp";

export function Logo({
    className,
    dark = false,
}: {
    className?: string;
    dark?: boolean;
}) {
    return (
        <Link
            href="/"
            aria-label={brandAlt}
            className={cn("inline-flex items-center gap-x-2 mt-4", className)}
        >
            <Image
                src={logoSrc}
                alt={brandAlt}
                width={757}
                height={460}
                priority
                className="h-[clamp(2.5rem,8.8vh,3.5rem)] w-auto object-contain"
            />
            <div className="uppercase font-body font-semibold text-small">
              <h2>Information Technology</h2>
              <h2>Jadavpur University</h2>
            </div>
        </Link>
    );
}
