import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EvidencePlaceholder } from "../../components/EvidencePlaceholder";
import { ExpandableEvidence } from "../../components/ExpandableEvidence";
import { ProjectStatus } from "../../components/ProjectStatus";
import { projects } from "../../data/portfolio";

const caseSections = [
  ["context", "Context & question"],
  ["contribution", "My contribution"],
  ["outcome", "Outcome"],
  ["evidence", "Evidence"],
] as const;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return { title: project.shortTitle, description: project.summary };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const projectNumber = String(projects.findIndex((item) => item.slug === slug) + 1).padStart(2, "0");
  const isNaca = project.slug === "naca-0012-aerodynamics";
  const reportLink = project.publicLinks.find((link) => link.status === "available" && link.href.endsWith(".pdf"));

  return (
    <main id="main-content" className={`case-study case-study--${project.accent}${isNaca ? " case-study--naca" : ""}`}>
      <section className="case-hero">
        <nav className="case-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span>/</span><Link href="/work">Work</Link><span>/</span><span>{projectNumber}</span>
        </nav>
        <div className="case-hero__topline">
          <p className="case-hero__category">{projectNumber} — {project.relationships[0]}</p>
          <div className="case-hero__actions">
            {reportLink && <a className="case-report-button" href={reportLink.href} download>Download complete report <span aria-hidden="true">↗</span></a>}
            <ProjectStatus status={project.status} />
          </div>
        </div>
        <h1>{project.title}</h1>
        <p className="case-hero__question">{project.questionOutcome}</p>
        <div className="case-meta">
          <span><small>Status</small><strong>{project.status}</strong></span>
          <span><small>Dates</small><strong>{project.dates}</strong></span>
          <span><small>Role</small><strong>{project.role}</strong></span>
          <span><small>Affiliation</small><strong>{project.affiliation}</strong></span>
        </div>
      </section>

      <div className="case-editorial">
        <nav className="case-toc" aria-label="Project sections">
          {caseSections.map(([id, label], index) => (
            <a href={`#${id}`} key={id}>{index + 1} · {label}</a>
          ))}
        </nav>

        <div className="case-editorial__content">
          <section className="case-editorial-section" id="context" aria-labelledby="context-title">
            <div className="case-editorial-section__heading"><span>1</span><h2 id="context-title">Context &amp; question</h2></div>
            <p className="case-editorial__question">{project.questionOutcome}</p>
            <p>{project.summary}</p>
            {project.contextDetails?.map((detail) => <p key={detail}>{detail}</p>)}
            {project.metrics?.length ? (
              <dl className="case-metrics" aria-label="Experiment record">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt>{metric.label}</dt>
                    <dd>{metric.value}</dd>
                    {metric.note && <small>{metric.note}</small>}
                  </div>
                ))}
              </dl>
            ) : null}
          </section>

          <section className="case-editorial-section" id="contribution" aria-labelledby="contribution-title">
            <div className="case-editorial-section__heading"><span>2</span><h2 id="contribution-title">My contribution</h2></div>
            <ul className="case-bullet-list">
              {project.contribution.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>

          <section className="case-editorial-section" id="outcome" aria-labelledby="outcome-title">
            <div className="case-editorial-section__heading"><span>3</span><h2 id="outcome-title">Outcome</h2></div>
            <p className="case-outcome">{project.outcome}</p>
          </section>

          <section className="case-editorial-section" id="evidence" aria-labelledby="evidence-title">
            <div className="case-editorial-section__heading"><span>4</span><h2 id="evidence-title">Evidence</h2></div>
            <p className="case-section-intro">{project.evidenceNote ?? "Project diagrams, results, and supporting material will appear here as the work develops."}</p>
            {project.evidence.length ? (
              <div className="evidence-grid">
                {project.evidence.map((item) => item.status === "available" && item.src && item.alt && item.width && item.height ? (
                  <ExpandableEvidence key={item.label} label={item.label} src={item.src} alt={item.alt} caption={item.caption} width={item.width} height={item.height} fullSrc={item.fullSrc} fullWidth={item.fullWidth} fullHeight={item.fullHeight} />
                ) : <EvidencePlaceholder key={item.label} label="In progress" description={item.label} />)}
              </div>
            ) : <p className="case-empty-state">Project evidence will be added as the work develops.</p>}
          </section>

        </div>
      </div>
    </main>
  );
}
