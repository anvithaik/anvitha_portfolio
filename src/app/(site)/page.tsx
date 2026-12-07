import { Contact } from "@/components/sections/Contact";
import { Stack } from "@/components/sections/Stack";
import { Story } from "@/components/story/Story";
import { contact, profile, site } from "@/content/profile";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: site.url,
  jobTitle: profile.role,
  email: `mailto:${contact.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Kannur", addressRegion: "Kerala", addressCountry: "IN" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "ITM College of Arts and Science, Mayyil" },
    { "@type": "HighSchool", name: "Chelora Higher Secondary School" },
  ],
  sameAs: [contact.github, contact.linkedin],
  knowsAbout: ["Full-stack development", "MERN stack", "Next.js", "NestJS", "Artificial intelligence", "Machine learning"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <Story
        interlude={
          // The tools sit on solid ground between the last chapter and the finale.
          <div className="relative z-10 bg-[#0e1820]">
            <Stack />
          </div>
        }
      />
      <Contact />
    </>
  );
}
