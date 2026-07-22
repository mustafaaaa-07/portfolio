import type { Metadata } from "next";
import { contact } from "../data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Mustafa Rana about engineering research, fluids, modelling, or collaboration.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="contact-page">
      <section className="contact-orbit">
        <div className="contact-orbit__rings" aria-hidden="true"><i /><i /><i /><span /></div>
        <div className="contact-orbit__copy">
          <p className="technical-label signal-cyan">OPEN CHANNEL / CONTACT</p>
          <h1>Compare notes on fluids, models, or machines.</h1>
          <p>
            The clearest route is email. I am especially interested in conversations around aerodynamics,
            rotating packed beds, desalination, membranes, CFD, experiments and data-driven modelling.
          </p>
          <a className="contact-primary" href={contact.email.href}>mustafaranaa007@gmail.com <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section className="contact-index" aria-label="Contact and documents">
        <a href={contact.linkedIn.href} target="_blank" rel="noreferrer"><span>01</span><strong>LinkedIn</strong><small>Professional profile</small><b aria-hidden="true">↗</b></a>
        <a href={contact.github.href} target="_blank" rel="noreferrer"><span>02</span><strong>GitHub</strong><small>Projects and source code</small><b aria-hidden="true">↗</b></a>
        <a href={contact.resume.href} download><span>03</span><strong>Résumé</strong><small>Download PDF</small><b aria-hidden="true">↗</b></a>
      </section>
    </main>
  );
}
