import { ConstructionSwarm } from "@/components/visuals/construction-swarm";
import { DocumentHero } from "@/components/sections/document-hero";
import {
  BackgroundSection,
  CapabilitiesSection,
  ContactSection,
  ExperienceSection,
  WorkSection,
} from "@/components/sections/home-sections";
import { portfolio, projects } from "@/data/portfolio";

export const metadata = { alternates: { canonical: "/portfolio" } };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolio.identity.fullName,
  alternateName: portfolio.identity.displayName,
  url: portfolio.metadata.siteUrl,
  email: portfolio.links.email,
  homeLocation: {
    "@type": "Place",
    name: portfolio.identity.location,
  },
  sameAs: [portfolio.links.github, portfolio.links.linkedin],
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: portfolio.education.institution,
  },
  knowsAbout: [
    "Software engineering",
    "Distributed systems",
    "Data infrastructure",
    "Applied artificial intelligence",
    "Machine learning systems",
  ],
  subjectOf: projects.map((project) => ({
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.summary,
    codeRepository: project.repository,
    url: `${portfolio.metadata.siteUrl}/projects/${project.slug}`,
  })),
};

export default function Home() {
  return (
    <>
      <ConstructionSwarm />
      <main className="page-shell home-document" id="main-content">
        <DocumentHero />
        <ExperienceSection />
        <WorkSection />
        <CapabilitiesSection />
        <BackgroundSection />
      </main>
      <ContactSection />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
