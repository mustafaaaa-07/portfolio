import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the finished portfolio home page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Mustafa Rana — Engineering signals, models &amp; machines<\/title>/i);
  assert.match(html, /MECHANICAL ENGINEERING · UNIVERSITY OF TORONTO/i);
  assert.match(html, />Mustafa Rana<\/h1>/i);
  assert.match(html, /Rotating packed-bed carbon capture/i);
  assert.match(html, /Membrane &amp; desalination ML/i);
  assert.match(html, /NACA 0012 aerodynamics/i);
  assert.match(html, /Vapour Permeance ML/i);
  assert.doesNotMatch(html, /Explore my work|Download résumé|Introduction actions/i);
  assert.match(html, /Experience timeline/i);
  assert.match(html, /2023[\s\S]*Mapped NACA 0012 surface pressure to identify aerodynamic stall/i);
  assert.match(html, /2025[\s\S]*Began Mechanical Engineering at the University of Toronto/i);
  assert.match(html, /2026[\s\S]*Developing carbon-capture models and membrane permeance machine learning/i);
  assert.doesNotMatch(html, /Next[\s\S]*Aerospace systems/i);
  assert.match(html, /In my lifetime, I want to/i);
  assert.match(html, /Make space travel accessible to the masses/i);
  assert.match(html, /green rocket fuel/i);
  assert.match(html, /Geometry Dash/i);
  assert.match(html, /Brazilian jiu-jitsu/i);
  assert.doesNotMatch(html, /Work beyond the project map|Research Intern|Intern, Virtual Software Infrastructure/i);
  assert.doesNotMatch(html, /Current signal|Trace the work|Open a channel|Selected work|Supporting work|THE THROUGH-LINE|Off-axis motion/i);
  assert.doesNotMatch(html, /ENGINEERING SCIENCE|FIELD \/ STABLE|SIGNAL SYSTEMS|FLOW · RESISTANCE|DATA · THERMAL|PRESSURE · LIFT|MODEL · PERMEANCE/i);
  assert.match(html, /Skip to content/);
  assert.match(html, /mustafaranaa007@gmail\.com/);
  assert.match(html, /http:\/\/localhost(?::3000)?\/og\.png/);
  assert.doesNotMatch(html, /react-loading-skeleton|Your site is taking shape/i);
});

test("renders accessible work and project routes", async () => {
  const [workResponse, projectResponse, rpbResponse] = await Promise.all([
    render("/work"),
    render("/work/naca-0012-aerodynamics"),
    render("/work/rotating-packed-bed-carbon-capture"),
  ]);
  assert.equal(workResponse.status, 200);
  assert.equal(projectResponse.status, 200);
  assert.equal(rpbResponse.status, 200);

  const [workHtml, nacaHtml, rpbHtml] = await Promise.all([workResponse.text(), projectResponse.text(), rpbResponse.text()]);
  assert.match(workHtml, /Accessible index/);
  assert.match(workHtml, /All project states/);
  assert.match(workHtml, /Praxis II Astrophotography Thermal Glove/i);
  assert.doesNotMatch(workHtml, /CIV102 Bridge|Sailing Race Timing|Praxis I Engineering Design|PHY180 Pendulum/i);
  assert.doesNotMatch(workHtml, /Work connected by method|Project relationships|PROJECT CONSTELLATION/i);
  assert.match(nacaHtml, /Context &amp; question/);
  assert.match(nacaHtml, /My contribution/);
  assert.doesNotMatch(nacaHtml, /id="method"|id="limitations"|id="integrity"|id="tools"/i);
  assert.doesNotMatch(nacaHtml, /<small>Discipline<\/small>/i);
  assert.ok(nacaHtml.indexOf('id="outcome"') < nacaHtml.indexOf('id="evidence"'));
  assert.match(nacaHtml, /14°/);
  assert.match(nacaHtml, /1\.304/);
  assert.match(nacaHtml, /approximately 23,000/i);
  assert.match(nacaHtml, /figure-06-pressure-distribution-8deg-full\.png/i);
  assert.match(nacaHtml, /figure-07-lift-curve\.png/i);
  assert.match(nacaHtml, /figure-09-experimental-theory-comparison-full\.png/i);
  assert.doesNotMatch(nacaHtml, /\/_next\/image\?url=/i);
  assert.doesNotMatch(nacaHtml, /figure-19-pressure-18deg\.png/i);
  assert.match(nacaHtml, /naca-0012-pressure-distribution-report\.pdf/i);
  assert.match(nacaHtml, /Download complete report/i);
  assert.match(rpbHtml, /Context &amp; question/);
  assert.match(rpbHtml, /My contribution/);
  assert.match(rpbHtml, /Outcome/);
  assert.match(rpbHtml, /Evidence/);
  assert.doesNotMatch(rpbHtml, /id="method"|id="limitations"|id="integrity"|id="tools"/i);
  assert.doesNotMatch(rpbHtml, /<small>Discipline<\/small>/i);
  assert.ok(rpbHtml.indexOf('id="outcome"') < rpbHtml.indexOf('id="evidence"'));
});

test("keeps the repository lean and preserves required assets", async () => {
  const [packageJson, globals] = await Promise.all([
    readFile(new URL("package.json", root), "utf8"),
    readFile(new URL("app/globals.css", root), "utf8"),
  ]);

  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(globals, /prefers-reduced-motion:\s*reduce/);
  assert.match(globals, /focus-visible/);
  await access(new URL("public/mustafa-rana-resume.pdf", root));
  await access(new URL("public/projects/naca-0012/figure-07-lift-curve.png", root));
  await access(new URL("public/projects/naca-0012/figure-06-pressure-distribution-8deg-full.png", root));
  await access(new URL("public/projects/naca-0012/figure-07-lift-curve-full.png", root));
  await access(new URL("public/projects/naca-0012/figure-09-experimental-theory-comparison-full.png", root));
  await access(new URL("public/projects/naca-0012/naca-0012-pressure-distribution-report.pdf", root));
});
