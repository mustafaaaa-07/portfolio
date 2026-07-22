import type { Metadata } from "next";
import Link from "next/link";
import { hobbies } from "../data/portfolio";

export const metadata: Metadata = {
  title: "Hobbies",
  description: "Photography, Geometry Dash, basketball, and MMA—personal motion beyond engineering work.",
};

export default function HobbiesPage() {
  return (
    <main id="main-content" className="page-shell hobbies-page">
      <section className="page-hero page-hero--hobbies">
        <div>
          <p className="technical-label signal-cyan">OFF-AXIS / PERSONAL MOTION</p>
          <h1>Timing, trajectories, apertures and footwork.</h1>
          <p className="page-hero__intro">Four interests that change the subject without changing the way I notice motion.</p>
        </div>
        <div className="hobby-hero-field" aria-hidden="true"><i /><i /><i /><i /><span /></div>
      </section>

      <section className="hobby-sequence" aria-label="Hobbies">
        {hobbies.map((hobby, index) => (
          <article className={`hobby-chapter hobby-chapter--${index + 1}`} id={hobby.slug} key={hobby.slug}>
            <div className="hobby-chapter__number">0{index + 1}</div>
            <div className="hobby-chapter__motif" aria-hidden="true"><i /><i /><i /><span /></div>
            <div className="hobby-chapter__copy">
              <p className="technical-label">{hobby.motif}</p>
              <h2>{hobby.title}</h2>
              <p>{hobby.description}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="return-signal">
        <span aria-hidden="true"><i /></span>
        <div><p className="technical-label">RETURN / MAIN FIELD</p><h2>Back to the engineering map.</h2><Link className="text-link" href="/work">Trace the projects <span aria-hidden="true">↗</span></Link></div>
      </section>
    </main>
  );
}
