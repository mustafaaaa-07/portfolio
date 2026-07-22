import type { Metadata } from "next";
import Link from "next/link";
import { ProjectStatus } from "../components/ProjectStatus";
import { projects } from "../data/portfolio";

export const metadata: Metadata = {
  title: "Work",
  description: "Engineering research, modelling, experiments, and physical design by Mustafa Rana.",
};

export default function WorkPage() {
  return (
    <main id="main-content" className="page-shell">
      <section className="work-index" aria-labelledby="work-index-title">
        <div className="section-heading section-heading--inline">
          <p className="technical-label"><span>01</span> / Accessible index</p>
          <h2 id="work-index-title">All project states</h2>
        </div>
        <div className="work-table" role="list">
          {projects.map((project, index) => (
            <Link className="work-table__row" href={`/work/${project.slug}`} key={project.slug} role="listitem">
              <span className="work-table__number">{String(index + 1).padStart(2, "0")}</span>
              <div className="work-table__content">
                <span className="work-table__title"><strong>{project.title}</strong></span>
                <p className="work-table__summary">{project.summary}</p>
                <div className="work-table__tags" aria-label="Project details">
                  <span className="work-table__tag work-table__tag--primary">{project.relationships[0]}</span>
                  {project.relationships.length > 1 ? (
                    <span className="work-table__tag">{project.relationships.slice(1).join(" · ")}</span>
                  ) : null}
                  <span className="work-table__tag">{project.dates}</span>
                </div>
              </div>
              <div className="work-table__state">
                <ProjectStatus status={project.status} />
                <span className="work-table__read">Read <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
