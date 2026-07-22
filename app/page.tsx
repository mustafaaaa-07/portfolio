import type { Metadata } from "next";
import Link from "next/link";
import { ResearchMotif } from "./components/ResearchMotif";
import { SignalField, type SignalFieldNode } from "./components/SignalField";
import { projects } from "./data/portfolio";

export const metadata: Metadata = {
  title: { absolute: "Mustafa Rana — Engineering signals, models & machines" },
  description:
    "Mustafa Rana is a University of Toronto Mechanical Engineering student working across aerodynamics, fluid systems, machine learning and physical design.",
};

const rotatingPackedBed = projects.find(
  (project) => project.slug === "rotating-packed-bed-carbon-capture",
)!;
const vapourPermeance = projects.find(
  (project) => project.slug === "vapour-permeance-ml",
)!;

const currentResearch = [rotatingPackedBed, vapourPermeance];

const experienceTimeline = [
  { year: "2023", label: "Mapped NACA 0012 surface pressure to identify aerodynamic stall" },
  { year: "2025", label: "Began Mechanical Engineering at the University of Toronto" },
  { year: "2026", label: "Developing carbon-capture models and membrane permeance machine learning" },
];

const lifetimeGoals = [
  "Make space travel accessible to the masses",
  "Help rework the aerospace sector to focus more on travel and exploration rather than defence",
  "Develop green rocket fuel for space travel",
  "Beat a top 10 level in Geometry Dash",
  "Become a brown belt in Brazilian jiu-jitsu",
];

const heroNodes: SignalFieldNode[] = [
  {
    id: "rpb",
    label: "Rotating packed-bed carbon capture",
    href: "/work/rotating-packed-bed-carbon-capture",
    code: "RPB",
    accent: "cyan",
  },
  {
    id: "ml",
    label: "Membrane & desalination ML",
    href: "/work/desalination-membrane-machine-learning",
    code: "ML",
    accent: "violet",
  },
  {
    id: "naca",
    label: "NACA 0012 aerodynamics",
    href: "/work/naca-0012-aerodynamics",
    code: "NACA",
    accent: "coral",
  },
  {
    id: "vapour",
    label: "Vapour Permeance ML",
    href: "/work/vapour-permeance-ml",
    code: "VPM",
    accent: "starlight",
  },
];

export default function Home() {
  return (
    <main id="main-content">
      <section className="home-hero home-hero--reduced" aria-labelledby="home-title">
        <div className="home-hero__copy">
          <p className="technical-label signal-cyan">
            MECHANICAL ENGINEERING · UNIVERSITY OF TORONTO
          </p>
          <h1 id="home-title">Mustafa Rana</h1>
          <p className="home-hero__intro">
            I&apos;m a Mech Eng student at UofT — interested in fluid systems 
            and machine learning — looking to someday use my skills to create space systems
            and tools to take humanity further than ever before
          </p>
        </div>
        <SignalField className="home-hero__field" nodes={heroNodes} />
      </section>

      <section className="section research-now research-now--bare" aria-label="Current research">
        <div className="research-split">
          {currentResearch.map((project) => (
            <article className="research-channel" key={project.slug}>
              <ResearchMotif variant={project.slug === "rotating-packed-bed-carbon-capture" ? "rotor" : "permeance"} />
              <div>
                <p className="technical-label">PRIMARY FOCUSES</p>
                <h3>{project.shortTitle}</h3>
                <p>{project.questionOutcome}</p>
                <Link className="text-link" href={`/work/${project.slug}`}>
                  Open project section <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section home-timeline" aria-labelledby="home-timeline-title">
        <div className="home-timeline__heading">
          <span className="home-timeline__index">02</span>
          <h2 id="home-timeline-title">Experience timeline</h2>
        </div>
        <ol className="home-timeline__track">
          {experienceTimeline.map((milestone, index) => (
            <li key={`${milestone.year}-${milestone.label}`}>
              <span className="home-timeline__node" aria-hidden="true" />
              <span className="home-timeline__year">{milestone.year}</span>
              <strong>{milestone.label}</strong>
              {index < experienceTimeline.length - 1 && (
                <span className="home-timeline__connector" aria-hidden="true" />
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="section lifetime-goals" aria-labelledby="lifetime-goals-title">
        <div className="lifetime-goals__heading">
          <span className="lifetime-goals__index">03</span>
          <span className="lifetime-goals__rule" aria-hidden="true" />
          <h2 id="lifetime-goals-title">In my lifetime, I want to...</h2>
        </div>
        <ul className="lifetime-goals__list">
          {lifetimeGoals.map((goal) => (
            <li key={goal}>
              <span aria-hidden="true">→</span>
              <p>{goal}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
