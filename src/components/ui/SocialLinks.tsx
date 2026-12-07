import type { ComponentType, SVGProps } from "react";
import { ArrowUpRight, Document, Download, GitHubMark, LinkedInMark, Mail } from "@/components/icons";
import { Magnetic } from "@/components/ui/Magnetic";
import { contact } from "@/content/profile";

type Icon = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

export type SocialLink = {
  label: string;
  /** What the link points at, in words a visitor recognises. */
  handle: string;
  href: string;
  Icon: Icon;
  kind: "external" | "mail" | "download";
};

export const socials: SocialLink[] = [
  { label: "GitHub", handle: "anvithaik", href: contact.github, Icon: GitHubMark, kind: "external" },
  { label: "LinkedIn", handle: "in/anvithaik", href: contact.linkedin, Icon: LinkedInMark, kind: "external" },
  { label: "Email", handle: contact.email, href: `mailto:${contact.email}`, Icon: Mail, kind: "mail" },
  { label: "Résumé", handle: "PDF, one page", href: contact.resume, Icon: Document, kind: "download" },
];

const linkProps = (s: SocialLink) =>
  s.kind === "external"
    ? { target: "_blank", rel: "noopener noreferrer" }
    : s.kind === "download"
      ? { download: "Anvitha_IK_Resume.pdf" }
      : {};

/** Round icon buttons: the brand mark alone, named by the cursor and for screen readers. */
export function SocialIcons({
  className = "",
  only,
  size = "md",
}: {
  className?: string;
  only?: string[];
  size?: "md" | "lg";
}) {
  const list = only ? socials.filter((s) => only.includes(s.label)) : socials;
  const box = size === "lg" ? "h-12 w-12" : "h-11 w-11";
  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {list.map((s) => (
        <li key={s.label}>
          <Magnetic strength={0.3}>
            <a
              href={s.href}
              {...linkProps(s)}
              aria-label={s.kind === "download" ? "Download résumé (PDF)" : s.label}
              data-cursor={s.label}
              className={`grid ${box} place-items-center rounded-full border border-line-strong text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-bg`}
            >
              <s.Icon size={18} strokeWidth={1.5} />
            </a>
          </Magnetic>
        </li>
      ))}
    </ul>
  );
}

/** A labelled list: icon, name and handle, for places with room to read. */
export function SocialList({ className = "", only }: { className?: string; only?: string[] }) {
  const list = only ? socials.filter((s) => only.includes(s.label)) : socials;
  return (
    <ul className={`divide-y divide-line border-y border-line ${className}`}>
      {list.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            {...linkProps(s)}
            className="group flex items-center gap-4 py-3.5 text-ink transition-colors hover:text-accent"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-accent">
              <s.Icon size={17} strokeWidth={1.5} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block leading-tight">{s.label}</span>
              <span className="block truncate text-[0.875rem] leading-tight text-muted">{s.handle}</span>
            </span>
            {s.kind === "download" ? (
              <Download size={15} className="text-muted transition-colors group-hover:text-accent" />
            ) : (
              <ArrowUpRight
                size={15}
                className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
