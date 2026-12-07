import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";
import { GLImage } from "@/components/gl/GLImage";
import { Kinetic } from "@/components/ui/Kinetic";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { projects } from "@/content/profile";

// Every slug is prerendered, and the whole page depends on it, so a blocking
// navigation is the right trade: links prefetch the full page instead of a shell.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.title} · Anvitha I K`, description: p.summary },
  };
}

export default async function CaseStudy(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="px-5 pb-12 pt-32 sm:px-8 md:pt-40 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <TransitionLink
          href="/#work"
          label="Work"
          className="group inline-flex items-center gap-2 text-[1rem] text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={16} className="transition-transform duration-500 group-hover:-translate-x-1" />
          All work
        </TransitionLink>

        <header className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-[1rem] text-muted">
              {p.status}, {p.year}
            </p>
            <Kinetic
              as="h1"
              start="top 100%"
              className="mt-6 font-display text-[clamp(3.5rem,10vw,10.5rem)] leading-[0.9] tracking-[-0.035em] text-ink"
            >
              {p.title}
            </Kinetic>
            <p className="mt-8 max-w-[52ch] text-[1.1875rem] leading-[1.6] text-ink-soft">{p.summary}</p>
          </div>

          <dl className="self-end border-t border-line text-[1rem] lg:col-span-4">
            {[
              ["Type", p.kind],
              ["Year", p.year],
              ["Status", p.status],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6rem_1fr] border-b border-line py-3">
                <dt className="text-muted">{k}</dt>
                <dd className="text-ink">{v}</dd>
              </div>
            ))}
            {p.github && (
              <div className="grid grid-cols-[6rem_1fr] border-b border-line py-3">
                <dt className="text-muted">GitHub</dt>
                <dd className="min-w-0">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink [overflow-wrap:anywhere] hover:text-accent"
                  >
                    {/* Let long repository names wrap at their separators, not mid-word. */}
                    {p.github
                      .replace("https://github.com/", "")
                      .split(/(?<=[/_-])/)
                      .map((part, i) => (
                        <Fragment key={i}>
                          {i > 0 && <wbr />}
                          {part}
                        </Fragment>
                      ))}
                    <ArrowUpRight size={13} className="ml-1.5 inline-block align-[-1px]" />
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </header>

        <figure className="mt-16 md:mt-24">
          <GLImage
            src={p.cover.src}
            alt={p.cover.alt}
            width={p.cover.width}
            height={p.cover.height}
            sizes="(min-width: 1440px) 1340px, 94vw"
            priority
            className="block h-full w-full object-cover"
            frameClassName="aspect-[16/10] rounded-[3px] bg-surface md:aspect-[16/9]"
          />
          <figcaption className="caption mt-3">
            {p.cover.placeholder ? "Placeholder image. Screenshots of Work Buddy are coming soon." : p.title}
          </figcaption>
        </figure>

        {p.numbers && (
          <dl className="mt-20 grid grid-cols-2 border-t border-line md:grid-cols-4">
            {p.numbers.map((n) => (
              <div key={n.label} className="border-b border-line py-6 pr-6 md:border-b-0">
                <dt className="caption">{n.label}</dt>
                <dd className="numerals mt-2 font-display text-[3.5rem] leading-none tracking-[-0.03em] text-accent">
                  {n.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="caption">Built with</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 text-[1rem] text-ink sm:grid-cols-3 lg:grid-cols-1">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="space-y-16 lg:col-span-8 lg:col-start-5">
            {p.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="font-display text-[clamp(2rem,3.2vw,2.75rem)] leading-tight tracking-[-0.02em] text-ink">
                  {s.heading}
                </h2>
                {s.body && <p className="mt-5 max-w-[64ch] text-[1.125rem] leading-[1.75] text-ink-soft">{s.body}</p>}
                {s.points && (
                  <ul className="mt-6 max-w-[68ch] border-t border-line">
                    {s.points.map((pt) => (
                      <li key={pt} className="border-b border-line py-4 text-[1.0625rem] leading-[1.7] text-ink-soft">
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>

        {p.gallery && (
          <div className="mt-24 grid gap-10 md:grid-cols-2">
            {p.gallery.map((g) => (
              <figure key={g.src}>
                <GLImage
                  src={g.src}
                  alt={g.alt}
                  width={g.width}
                  height={g.height}
                  sizes="(min-width: 768px) 46vw, 92vw"
                  className="block h-auto w-full"
                  frameClassName="rounded-[3px]"
                />
                <figcaption className="caption mt-3">{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}

        <nav aria-label="Next project" className="mt-32 border-t border-line pt-10">
          <p className="caption">Next project</p>
          <TransitionLink
            href={`/work/${next.slug}`}
            label={next.title}
            className="group mt-3 flex items-end justify-between gap-6 font-display text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.03em] text-ink"
          >
            <span className="transition-colors duration-500 group-hover:text-accent">{next.title}</span>
            <ArrowRight size={48} className="mb-2 shrink-0 transition-transform duration-500 group-hover:translate-x-2" />
          </TransitionLink>
        </nav>
      </div>
    </article>
  );
}
