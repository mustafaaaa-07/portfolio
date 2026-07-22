export type ProjectStatus = "ongoing" | "completed" | "developing";
export type ProjectAccent = "cyan" | "coral" | "violet";
export type ContentFlag = "available" | "planned";

export interface EvidenceItem {
  label: string;
  kind: "image" | "plot" | "diagram" | "document" | "code" | "data";
  status: ContentFlag;
  note?: string;
  src?: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
  featured?: boolean;
  fullSrc?: string;
  fullWidth?: number;
  fullHeight?: number;
}

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface PublicLink {
  label: string;
  href: string;
  status: ContentFlag;
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  status: ProjectStatus;
  dates: string;
  role: string;
  affiliation: string;
  summary: string;
  contextDetails?: string[];
  questionOutcome: string;
  metrics?: ProjectMetric[];
  contribution: string[];
  evidence: EvidenceItem[];
  evidenceNote?: string;
  outcome: string;
  relationships: string[];
  accent: ProjectAccent;
  publicLinks: PublicLink[];
}

export const projects: Project[] = [
  {
    slug: "rotating-packed-bed-carbon-capture",
    title: "Rotating Packed-Bed Carbon-Capture Research",
    shortTitle: "RPB Carbon Capture",
    status: "ongoing",
    dates: "February 2026–present",
    role: "Undergraduate Research Assistant",
    affiliation: "University of Sheffield, remote",
    summary:
      "Investigating how structured packing inside rotating packed beds can be characterized and represented for post-combustion carbon-capture modelling. The work examines dry and wet pressure drop, windage, liquid holdup, anisotropic packing, resistance correlations, and ways of connecting experimental characterization with porous-media CFD.",
    questionOutcome:
      "How can structured packing be characterized and represented so experimental pressure-loss behaviour can inform carbon-capture modelling?",
    contribution: [
      "Studied dry-bed aerodynamics and the inlet, packing-core, and outlet contributions to pressure loss.",
      "Investigated windage, gas slip, wet versus dry behaviour, liquid holdup, and rotor-speed effects.",
      "Compared experimental correlations and modelling approaches from recent literature.",
      "Investigated a decoupled dry-pressure-drop and wet-holdup characterization approach before combined mass-transfer work.",
    ],
    evidence: [
      { label: "RPB schematic", kind: "diagram", status: "planned" },
      { label: "Modelling workflow", kind: "diagram", status: "planned" },
      { label: "Code or correlation excerpt", kind: "code", status: "planned" },
    ],
    outcome:
      "Ongoing research scope; no completed experiment, CFD validation, or new symbolic-regression correlation is claimed.",
    relationships: ["fluid systems", "modelling/data", "signals and measurement"],
    accent: "cyan",
    publicLinks: [],
  },
  {
    slug: "desalination-membrane-machine-learning",
    title: "Desalination and Membrane Machine Learning",
    shortTitle: "Membrane & desalination ML",
    status: "ongoing",
    dates: "June 2026–present",
    role: "Research Intern",
    affiliation: "Laboratory of Advanced Membranes and Separations, LUMS",
    summary:
      "Developing two related workstreams: a reproducible machine-learning workflow for multi-effect desalination distillate prediction, and an investigation of data-driven and hybrid physics-plus-ML models for membrane permeance and selectivity.",
    questionOutcome:
      "How can reproducible ML workflows and physics-informed residual modelling help study desalination output and membrane behaviour without overstating limited data?",
    contribution: [
      "Prepared a Python structure for preprocessing, training, evaluation, and figures.",
      "Implemented CSV ingestion, feature/target separation, reproducible splitting, and training-only MinMax scaling.",
      "Prepared saved scaler/model artifacts and ANN evaluation with R², MAE, MSE, and RMSE.",
      "Investigated ANN convergence and SVR, with Random Forest and GBR comparisons planned.",
      "Investigated temperature and relative-humidity dependence and a hybrid physical-baseline-plus-ML-residual direction.",
    ],
    evidence: [
      { label: "Dataset excerpt", kind: "data", status: "planned" },
      { label: "Project plots", kind: "plot", status: "planned" },
      { label: "Code or repository", kind: "code", status: "planned" },
    ],
    outcome:
      "A developing research umbrella; neither workstream is presented as a completed paper or validated final model.",
    relationships: ["fluid systems", "modelling/data", "signals and measurement"],
    accent: "violet",
    publicLinks: [],
  },
  {
    slug: "vapour-permeance-ml",
    title: "Vapour Permeance ML",
    shortTitle: "Vapour Permeance ML",
    status: "developing",
    dates: "In development",
    role: "Details forthcoming",
    affiliation: "Details forthcoming",
    summary: "A dedicated project section for Vapour Permeance ML. Further project details will be added as the work progresses.",
    questionOutcome:
      "Creating a variety of hybrid physics based machine learning models to predict the water vapour permeance of a set of membranes",
    contribution: ["Project contribution details will be added as the work progresses."],
    evidence: [],
    outcome: "No technical results or performance claims have been added yet.",
    relationships: ["modelling/data", "fluid systems"],
    accent: "violet",
    publicLinks: [],
  },
  {
    slug: "naca-0012-aerodynamics",
    title: "NACA 0012 Pressure Distribution & Stall",
    shortTitle: "NACA 0012 aerodynamics",
    status: "completed",
    dates: "June–August 2024",
    role: "Author and analyst",
    affiliation: "Independent analysis · University of Nottingham wind-tunnel dataset",
    summary:
      "Converted pressure readings from 20 surface taps across 11 angles of attack into chordwise pressure distributions and an integrated lift curve, then compared the measured stall behaviour with published low-speed NACA 0012 data.",
    questionOutcome:
      "How can pressure distribution be used to identify the stall angle of a NACA 0012 aerofoil under subsonic flow?",
    metrics: [
      { label: "Surface taps", value: "20", note: "10 upper · 10 lower" },
      { label: "Angles tested", value: "11", note: "-2° to 18° · 2° steps" },
      { label: "Freestream velocity", value: "20 m/s" },
      { label: "Air density", value: "1.25 kg/m³" },
      { label: "Chord", value: "150 mm" },
      { label: "Dynamic pressure", value: "0.25 kPa" },
      { label: "Reynolds number", value: "≈23,000" },
      { label: "Measured stall", value: "14°", note: "Cₗ,max = 1.304" },
    ],
    contribution: [
      "Converted each tap's measured static pressure into pressure coefficient using the report's calculated dynamic pressure of 0.25 kPa.",
      "Normalized every tap position by the 150 mm chord and plotted upper- and lower-surface Cₚ distributions across x/c for each angle of attack.",
      "Integrated the lower-minus-upper pressure-coefficient difference across the chord to calculate Cₗ at all eleven angles.",
      "Located the experimental Cₗ peak, traced the post-stall decline, and compared the curve with low-speed reference data at Re = 48,000 and 88,000.",
      "Authored the complete ten-page technical report in LaTeX, including methodology, quantitative analysis, limitations, figures, and references.",
    ],
    evidence: [
      { label: "Figure 6 · Pressure distribution at 8°", kind: "plot", status: "available", src: "/projects/naca-0012/figure-06-pressure-distribution-8deg.png", fullSrc: "/projects/naca-0012/figure-06-pressure-distribution-8deg-full.png", alt: "Upper and lower surface pressure coefficient plotted against normalized chord position at 8 degrees angle of attack", caption: "Representative pre-stall Cₚ distribution showing upper-surface suction near the leading edge.", width: 3127, height: 2269, fullWidth: 1992, fullHeight: 1632 },
      { label: "Figure 7 · Experimental lift curve", kind: "plot", status: "available", src: "/projects/naca-0012/figure-07-lift-curve.png", fullSrc: "/projects/naca-0012/figure-07-lift-curve-full.png", alt: "Experimental coefficient of lift plotted against angle of attack, peaking at 14 degrees before declining", caption: "The integrated lift curve peaks at 14° with Cₗ,max = 1.304.", width: 2132, height: 1003, fullWidth: 2368, fullHeight: 1306 },
      { label: "Figure 9 · Experiment versus theory", kind: "plot", status: "available", src: "/projects/naca-0012/figure-09-experimental-theory-comparison.jpg", fullSrc: "/projects/naca-0012/figure-09-experimental-theory-comparison-full.png", alt: "Experimental lift curve compared with theory data at Reynolds numbers 48,000 and 88,000", caption: "The measured trend agrees with the references but stalls slightly later.", width: 622, height: 297, fullWidth: 2898, fullHeight: 1152 },
    ],
    evidenceNote: "Three report figures trace the analysis from pressure distribution to measured lift and theory comparison. Select any graph to enlarge it.",
    outcome:
      "The integrated pressure data produced a maximum lift coefficient of 1.304 at 14°, identifying 14° as the measured stall angle for this dataset. Cₗ then fell at 16° and 18°. The comparison dataset at Re = 48,000 stalled at approximately 13.5°; the report attributes the 0.5° difference primarily to the lower experimental Reynolds number of approximately 23,000.",
    relationships: ["fluid systems", "signals and measurement"],
    accent: "coral",
    publicLinks: [
      { label: "Download the complete technical report", href: "/projects/naca-0012/naca-0012-pressure-distribution-report.pdf", status: "available" },
    ],
  },
  {
    slug: "praxis-ii-astrophotography-thermal-glove",
    title: "Praxis II Astrophotography Thermal Glove",
    shortTitle: "Astrophotography thermal glove",
    status: "developing",
    dates: "In development",
    role: "Details forthcoming",
    affiliation: "University of Toronto",
    summary:
      "A dedicated project page for the Praxis II Astrophotography Thermal Glove. Further details will be added as the design progresses.",
    questionOutcome: "Project scope and design question forthcoming.",
    contribution: ["Project contribution details will be added as the design progresses."],
    evidence: [],
    outcome: "No performance, testing, or final-design claims have been added yet.",
    relationships: ["physical design", "signals and measurement"],
    accent: "coral",
    publicLinks: [],
  },
];

export interface ContactContent {
  name: string;
  academicContext: string;
  email: PublicLink;
  linkedIn: PublicLink;
  github: PublicLink;
  resume: PublicLink;
}

export const contact: ContactContent = {
  name: "Mustafa Rana",
  academicContext: "University of Toronto Mechanical Engineering student",
  email: { label: "Email", href: "mailto:mustafaranaa007@gmail.com", status: "available" },
  linkedIn: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mustafa-rana-949685389/",
    status: "available",
  },
  github: { label: "GitHub", href: "https://github.com/mustafaaaa-07", status: "available" },
  resume: { label: "Résumé", href: "/mustafa-rana-resume.pdf", status: "available" },
};

export interface Hobby {
  slug: string;
  title: string;
  description: string;
  motif: string;
}

export const hobbies: Hobby[] = [
  {
    slug: "photography",
    title: "Photography",
    description: "An interest spanning general photography and astrophotography.",
    motif: "Aperture opening into a small gallery",
  },
  {
    slug: "geometry-dash",
    title: "Geometry Dash",
    description: "An interest in rhythm, precision, and the pursuit of difficult levels.",
    motif: "Rhythmic geometric motion and a progress line without copyrighted game assets",
  },
  {
    slug: "basketball",
    title: "Basketball",
    description: "A personal interest shaped by movement, teamwork, and competition.",
    motif: "Trajectory arc or shot path",
  },
  {
    slug: "mma",
    title: "MMA",
    description: "A personal interest in timing, technique, and disciplined movement.",
    motif: "Restrained footwork paths, stance geometry, timing intervals, or impact ripples",
  },
];
