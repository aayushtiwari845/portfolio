import { Activity, ArrowUpRight, ChartColumn, Database, GitFork, Radio, Search } from "lucide-react";
import Link from "next/link";
import { homepageProjectSlugs, portfolio, projects } from "@/data/portfolio";

export function DocumentHero() {
  return (
    <section className="studio-hero" aria-labelledby="studio-title">
      <div className="studio-hero-main">
        <div className="studio-intro">
          <p className="studio-eyebrow" data-assemble>{portfolio.identity.displayName} / Software & AI engineering</p>
          <h1 id="studio-title" data-assemble>Backend systems.<br />Applied intelligence.</h1>
          <p className="studio-lead" data-assemble>{portfolio.identity.introduction}</p>
          <div className="studio-actions" data-assemble>
            <Link href="#work" className="studio-button">Explore my work <span aria-hidden="true">↗</span></Link>
            <Link href="/resume" className="studio-button studio-button-secondary">Read my résumé</Link>
          </div>
          <p className="studio-availability"><span />{portfolio.identity.availability}</p>
        </div>
        <nav className="studio-system" aria-label="Portfolio project map">
          <div className="studio-dispatch" data-assemble>
            <strong>Project directory</strong>
            <span>{projects.length} case studies</span>
          </div>
          <div className="studio-nodes">
            {homepageProjectSlugs.map(slug => {
              const project = projects.find(item => item.slug === slug)!;
              const Icon = { conclave: GitFork, tracepilot: Activity, fraud: Radio, civiclens: Database, ipo: ChartColumn, rolecall: Search }[project.visualKind];
              return (
                <Link data-assemble href={`/projects/${project.slug}`} className="studio-node" key={project.slug}>
                  <span className="studio-node-icon" aria-hidden="true"><Icon size={16} /></span>
                  <span className="studio-node-copy">
                    <strong>{project.visualKind === "fraud" ? "Fraud detection" : project.title}</strong>
                    <span className="studio-node-domain">{project.domain}</span>
                  </span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
      <div className="studio-context">
        <span>Experience across</span>
        {portfolio.experiences.map((experience) => <span key={experience.id}>{experience.company}</span>)}
        <span>{portfolio.identity.location}</span>
      </div>
    </section>
  );
}
