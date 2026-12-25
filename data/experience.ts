// Single source of truth for work experience. The home timeline cards, the
// /about timeline, the resume page, the Cortex console views and the globe
// all derive from this list. Newest first.

export interface ExperienceEntry {
  id: string;
  org: string;
  /** Company website, linked from the logo and name. */
  url: string;
  /** Shorter org name for tight UI. */
  shortOrg?: string;
  role: string;
  period: string;
  /** Location line used on the home cards and the about timeline. */
  location: string;
  /** Location line used on the resume page. */
  resumeLocation: string;
  current: boolean;
  /** Badge on the home card. */
  tag: "Contract" | "Current" | "Complete";
  /** One-paragraph description for the home card. */
  detail: string;
  /** Bullets for the about timeline. */
  timelinePoints: string[];
  /** Bullets for the resume page. */
  resumePoints: string[];
  /** Real company logo under /public. Omit to fall back to a monogram. */
  logo?: { src: string; alt: string; width: number; height: number; onLight?: boolean };
}

export const EXPERIENCE: readonly ExperienceEntry[] = [
  {
    id: "lumifi",
    logo: { src: "/images/logos/lumifi.svg", alt: "Lumifi Solutions logo", width: 64, height: 64 },
    org: "Lumifi Solutions",
    url: "https://www.lumifisolutions.com/",
    role: "Full-Stack Developer",
    period: "Nov 2026 - Present",
    location: "Sydney, Australia · Remote",
    resumeLocation: "Sydney, Australia · Remote",
    current: true,
    tag: "Current",
    detail:
      "Own architecture, frontend, backend and database work across multiple products, and manage production deployments, infrastructure and security, on Australian hours.",
    timelinePoints: [
      "Own end-to-end software delivery across architecture, frontend, backend and database design.",
      "Build interactive web apps, scalable platforms and internal management systems.",
      "Manage production deployments, infrastructure, security and ongoing application maintenance.",
      "Write integration and concurrency tests alongside the code, and run accessibility and responsive checks before handover.",
      "Work remotely on Australian hours, planning each day's work and reporting progress clearly.",
    ],
    resumePoints: [
      "Own end-to-end software delivery across architecture, frontend, backend and database design.",
      "Manage production deployments, infrastructure, security and ongoing application maintenance.",
    ],
  },
  {
    id: "remoteintegrity",
    logo: { src: "/images/logos/remoteintegrity.png", alt: "RemoteIntegrity logo", width: 192, height: 192, onLight: true },
    org: "RemoteIntegrity LLC",
    url: "https://remoteintegrity.com/",
    shortOrg: "RemoteIntegrity",
    role: "Full-Stack Developer",
    period: "Oct 2026 - Present",
    location: "Clearwater, Florida, USA · Remote",
    resumeLocation: "USA · Remote · Contract",
    current: true,
    tag: "Contract",
    detail:
      "Design enterprise architecture, data models and operational workflows, and develop full-stack features built for maintainability and scalability, with a US-based team across time zones.",
    timelinePoints: [
      "Design enterprise architecture, data models and operational workflows.",
      "Develop full-stack features with a focus on maintainability and scalability.",
      "Collaborate with international stakeholders on technical planning and software delivery.",
    ],
    resumePoints: [
      "Design enterprise architecture, data models and operational workflows.",
      "Develop full-stack features with a focus on maintainability and scalability.",
    ],
  },
  {
    id: "ledgercross",
    logo: { src: "/images/logos/ledgercross.svg", alt: "Ledgercross logo", width: 2048, height: 2048 },
    org: "Ledgercross",
    url: "https://www.ledgercross.com/",
    role: "Software Developer",
    period: "May 2026 - Sep 2026",
    location: "Dhaka, Bangladesh · On-site",
    resumeLocation: "Dhaka, Bangladesh · On-site",
    current: false,
    tag: "Complete",
    detail:
      "Independently delivered full-stack web and Android applications, and built backend services for document processing, fraud detection and automation.",
    timelinePoints: [
      "Independently delivered full-stack web and Android applications.",
      "Built backend services for document processing, fraud detection and business process automation.",
    ],
    resumePoints: [
      "Developed full-stack web and Android applications, taking independent ownership of product delivery.",
      "Engineered backend services for document processing, fraud detection and business process automation.",
    ],
  },
  {
    id: "bss",
    logo: { src: "/images/logos/bss.webp", alt: "Bangladesh Software Solution logo", width: 192, height: 192, onLight: true },
    org: "Bangladesh Software Solution (BSS)",
    url: "https://bssoln.com/",
    shortOrg: "Bangladesh Software Solution",
    role: "Software Engineer Intern",
    period: "Feb 2026 - Apr 2026",
    location: "Dhaka, Bangladesh · Hybrid",
    resumeLocation: "Dhaka, Bangladesh · Hybrid",
    current: false,
    tag: "Complete",
    detail:
      "Built responsive web interfaces and integrated them with REST APIs, working in agile, Git-based workflows.",
    timelinePoints: [
      "Built responsive web interfaces with HTML5, CSS3 and modern JavaScript (ES6+).",
      "Integrated frontend layouts with backend REST APIs, with robust error handling.",
      "Worked in agile workflows with Git for version control and deployment.",
    ],
    resumePoints: [
      "Developed responsive web interfaces and integrated REST APIs to support application functionality.",
    ],
  },
];

export const CURRENT_ROLES = EXPERIENCE.filter((e) => e.current);

/** e.g. "Lumifi Solutions + RemoteIntegrity" */
export const CURRENT_ORGS_LABEL = CURRENT_ROLES.map((e) => e.shortOrg ?? e.org).join(" + ");
