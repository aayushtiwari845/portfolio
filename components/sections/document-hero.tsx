import { ArrowUpRight, BriefcaseBusiness, FolderOpen } from "lucide-react";
import Link from "next/link";
import { CompanyMark } from "@/components/ui/company-mark";
import { portfolio, projects } from "@/data/portfolio";

export function DocumentHero() {
  return (
    <section className="studio-hero" aria-labelledby="studio-title">
      <div className="studio-hero-main">
        <div className="studio-intro">
          <p className="studio-eyebrow" data-assemble>{portfolio.identity.displayName} / Software & AI engineering</p>
          <h1 id="studio-title" data-assemble>Backend systems.<br />Applied intelligence.</h1>
          <p className="studio-lead" data-assemble>{portfolio.identity.introduction}</p>
          <div className="studio-actions" data-assemble>
            <Link href="#experience" className="studio-button">View experience <span aria-hidden="true">↗</span></Link>
            <Link href="/resume" className="studio-button studio-button-secondary">Read my résumé</Link>
          </div>
          <p className="studio-availability"><span />{portfolio.identity.availability}</p>
        </div>
        <nav className="studio-system" aria-label="Experience and projects">
          <div className="studio-dispatch" data-assemble>
            <strong>Engineering experience</strong>
            <span>{portfolio.experiences.length} internships</span>
          </div>
          <div className="studio-nodes">
            {portfolio.experiences.map(experience => (
              <Link data-assemble href={`#${experience.id}`} className="studio-node" key={experience.id}>
                <span className="studio-node-icon" aria-hidden="true">
                  {experience.id === "makeflow-backend-developer" ? <BriefcaseBusiness size={16} /> : <CompanyMark company={experience.id} />}
                </span>
                <span className="studio-node-copy">
                  <strong>{experience.company}</strong>
                  <span className="studio-node-domain">{experience.role}</span>
                </span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            ))}
            <Link data-assemble href="#work" className="studio-node">
              <span className="studio-node-icon" aria-hidden="true"><FolderOpen size={16} /></span>
              <span className="studio-node-copy"><strong>Selected projects</strong><span className="studio-node-domain">{projects.length} case studies</span></span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </div>
      <div className="studio-context">
        <span>Tools I build with</span>
        {["Python", "FastAPI", "PostgreSQL", "Next.js", "pgvector"].map(tool => <span key={tool}>{tool}</span>)}
      </div>
    </section>
  );
}
