import type { Metadata } from "next";
import Link from "next/link";
import { contact, education, experience, profile, projects, skillsForResume, strengths } from "@/content/profile";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Résumé of Anvitha I K, full-stack developer and BCA student in Kannur, Kerala.",
  alternates: { canonical: "/resume" },
};

const summary =
  "Third-year BCA student at ITM College of Arts and Science, Mayyil (Kannur University) who builds full-stack web applications with the MERN stack, Next.js and NestJS. Completed a 120-hour MERN Stack internship at RISS Technologies. Currently developing Work Buddy, an AI-assisted platform for finding skilled local workers in Kerala, and studying artificial intelligence and machine learning. Came to computing from a Higher Secondary background in Biology Science. Looking for a full-time role as a full-stack developer.";

const projectPoints: Record<string, string[]> = {
  "work-buddy": [
    "AI-assisted platform connecting people across Kerala’s 14 districts with admin-verified skilled workers; fully bilingual in English and Malayalam (664 translation keys).",
    "Monorepo with a Next.js 16 web app, a NestJS API and shared Zod schemas; bookings, worker approvals and suspensions each run in a single MongoDB transaction.",
    "Real-time chat and notifications with Socket.IO, Firebase Authentication with email verification and Google sign-in, and signed Cloudinary uploads.",
    "Gemini-based assistant, by text or Malayalam/English voice, that recommends available workers by a weighted score; 90 passing API tests with Vitest.",
  ],
  "student-management-system": [
    "MERN application with user registration and login, and full create, read, update and delete for student records.",
    "Express REST API with MongoDB and Mongoose; React front end with React Router.",
  ],
};

function H({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-[2mm] mt-[5mm] border-b border-[#d8d2c6] pb-[1.2mm] text-[8.5pt] font-semibold uppercase tracking-[0.08em] text-[#a63f25]">
      {children}
    </h2>
  );
}

export default function Resume() {
  return (
    <>
      <style>{`
        @page { size: A4; margin: 0; }
        html, body { background: #e9e6df !important; }
        @media print {
          html, body { background: #ffffff !important; }
          .sheet { box-shadow: none !important; margin: 0 !important; }
        }
      `}</style>

      <div className="no-print mx-auto flex max-w-[210mm] items-center justify-between px-2 py-6 text-[13px] text-[#3a352e]">
        <Link href="/" className="hover:underline">
          ← anvithaik.vercel.app
        </Link>
        <a href={contact.resume} download className="rounded-full bg-[#141210] px-4 py-2 text-[#efeae0] hover:bg-[#a63f25]">
          Download PDF
        </a>
      </div>

      <main
        className="sheet mx-auto mb-10 box-border min-h-[297mm] w-[210mm] bg-white px-[16mm] py-[12mm] font-sans text-[9.4pt] leading-[1.45] text-[#1d1b18] shadow-[0_1px_3px_rgba(0,0,0,0.12)]"
        style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
      >
        <header className="flex items-end justify-between gap-8">
          <div>
            <h1 className="font-display text-[30pt] font-normal leading-none tracking-[-0.01em] text-[#141210]">
              {profile.name}
            </h1>
            <p className="mt-[2mm] text-[10.5pt] text-[#3a352e]">Full-stack developer · BCA student</p>
          </div>
          <ul className="text-right text-[8.8pt] leading-[1.55] text-[#3a352e]">
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <a href={contact.linkedin}>{contact.linkedinHandle}</a>
            </li>
            <li>
              <a href={contact.github}>{contact.githubHandle}</a>
            </li>
            <li>{profile.location}</li>
          </ul>
        </header>
        <div className="mt-[4mm] h-[0.6pt] bg-[#a63f25]" />

        <H>Summary</H>
        <p className="text-[#2b2824]">{summary}</p>

        <H>Education</H>
        <div className="space-y-[2.4mm]">
          {education.map((e) => (
            <div key={e.degree}>
              <div className="flex items-baseline justify-between gap-6">
                <p className="font-semibold text-[#141210]">{e.degree}</p>
                <p className="shrink-0 text-[8.8pt] text-[#5b554c]">{e.period}</p>
              </div>
              <p className="text-[#3a352e]">
                {e.institution}
                {e.affiliation ? `, ${e.affiliation}` : ""}
                {e.status.includes("pursuing") ? " · Currently in 3rd year" : ""}
              </p>
              {e.detail && <p className="text-[8.8pt] text-[#5b554c]">{e.detail}</p>}
            </div>
          ))}
        </div>

        <H>Experience</H>
        {experience.map((x) => (
          <div key={x.company}>
            <div className="flex items-baseline justify-between gap-6">
              <p className="font-semibold text-[#141210]">
                {x.role}, {x.company}
              </p>
              <p className="shrink-0 text-[8.8pt] text-[#5b554c]">{x.period}</p>
            </div>
            <p className="text-[#3a352e]">
              {x.location} · {x.hours} · {x.program}
            </p>
            <ul className="mt-[1mm] list-disc space-y-[0.6mm] pl-[4.5mm] marker:text-[#a63f25]">
              {x.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}

        <H>Projects</H>
        <div className="space-y-[3mm]">
          {projects.map((p) => (
            <div key={p.slug}>
              <div className="flex items-baseline justify-between gap-6">
                <p className="text-[#141210]">
                  <span className="font-semibold">{p.title}</span>
                  <span className="text-[#5b554c]"> · {p.kind}</span>
                </p>
                <p className="shrink-0 text-[8.8pt] text-[#5b554c]">
                  {p.year}, {p.status.toLowerCase()}
                </p>
              </div>
              {p.github && (
                <p className="text-[8.6pt] text-[#5b554c]">
                  <a href={p.github}>{p.github.replace("https://", "")}</a>
                </p>
              )}
              <ul className="mt-[1mm] list-disc space-y-[0.6mm] pl-[4.5mm] marker:text-[#a63f25]">
                {(projectPoints[p.slug] ?? p.highlights).map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <H>Skills and strengths</H>
        <dl className="grid grid-cols-[24mm_1fr] gap-y-[1mm]">
          {skillsForResume.map((g) => (
            <div key={g.group} className="contents">
              <dt className="font-semibold text-[#141210]">{g.group}</dt>
              <dd className="text-[#2b2824]">{g.items.join(", ")}</dd>
            </div>
          ))}
          <dt className="font-semibold text-[#141210]">Strengths</dt>
          <dd className="text-[#2b2824]">{strengths.join(", ")}</dd>
        </dl>
      </main>
    </>
  );
}
