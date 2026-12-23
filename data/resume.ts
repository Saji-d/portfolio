import { EXPERIENCE } from "./experience";

export const resume = {
  about:
    "Full-Stack Developer and AI engineer building production web, mobile and voice-AI systems for teams in Australia and the US from Dhaka. Currently a Full-Stack Developer at Lumifi Solutions, with an ongoing contract at RemoteIntegrity.",
  experience: EXPERIENCE.map((e) => ({
    org: e.org,
    url: e.url,
    location: e.resumeLocation,
    role: e.tag === "Contract" ? `${e.role} (Contract)` : e.role,
    period: e.period,
    points: e.resumePoints,
  })),
  projects: [
    {
      name: "Lumifi SMS",
      link: null,
      stack: "Next.js, TypeScript, PostgreSQL, Drizzle ORM, Better Auth, Vitest",
      points: [
        "Developing a multi-tenant student management platform with PostgreSQL row-level security for Australian RTOs.",
      ],
    },
    {
      name: "Aria ERP",
      link: null,
      stack: "React, Express, TypeScript, PostgreSQL, Prisma, Vitest",
      points: [
        "Developing an enterprise ERP designed to unify workflows across 21 departments and 7 divisions.",
      ],
    },
    {
      name: "VoiceCon",
      link: "https://voicecon.app/",
      stack: "Kotlin, Jetpack Compose, Fastify, Prisma, PostgreSQL, Python, PyTorch, Twilio",
      points: [
        "Integrated Android, billing APIs and Twilio with a GPU-powered real-time voice conversion pipeline.",
      ],
    },
    {
      name: "InvoicePilot",
      link: null,
      stack: "Python, FastAPI, Redis Streams, Supabase, Cloudflare R2",
      points: [
        "Engineered an OCR extraction service with fraud detection, Redis Streams workers and 246 automated tests.",
      ],
    },
    {
      name: "GradMeridian (Open Source)",
      link: "https://github.com/Saji-d/gradmeridian",
      stack: "Next.js, TypeScript, Tailwind CSS, Vitest, Playwright",
      points: [
        "Independently developed a local-first graduate study and IELTS platform with automated testing and CI.",
      ],
    },
    {
      name: "Lumifi Solutions Website",
      link: "https://www.lumifisolutions.com/",
      stack: "Astro, React, TypeScript, GSAP, Lenis, Motion",
      points: [
        "Engineered an interactive corporate website with custom motion systems and six animated product showcases.",
      ],
    },
    {
      name: "Qualify First",
      link: "https://qualifyfirst.com.au/",
      stack: "Astro, React, TypeScript, Three.js, MySQL, Tiptap",
      points: [
        "Delivered a production RPL facilitator website with a custom CMS, replacing its legacy WordPress site.",
      ],
    },
    {
      name: "World Bridge",
      link: null,
      stack: "Next.js, React, TypeScript, GSAP, PostgreSQL",
      points: [
        "Developing a dual-market recruitment platform with a résumé bank and geolocation-based routing.",
      ],
    },
  ],
  education: [
    {
      org: "American International University-Bangladesh (AIUB)",
      degree: "Bachelor of Science in Computer Science and Engineering",
      detail: "CGPA 3.91 / 4.00",
      period: "Sep 2022 - Apr 2026",
    },
    {
      org: "BAF Shaheen College Dhaka",
      degree: "Higher Secondary Certificate (HSC), Science",
      detail: "GPA 5.00 / 5.00",
      period: "Jun 2019 - Dec 2021",
    },
    {
      org: "Kurmitola High School & College",
      degree: "Secondary School Certificate (SSC), Science",
      detail: "GPA 5.00 / 5.00",
      period: "Jan 2017 - Feb 2019",
    },
  ],
  thesis: {
    name: "Neuro-Screen: Evaluating Stacked Ensemble for Predicting Cognitive Symptoms in University Students at Sleep Risk",
    stack: "PyTorch, scikit-learn, CatBoost, XGBoost, LightGBM, Streamlit",
    points: [
      "Group research project at AIUB: built the Streamlit app and ran the re-analysis of 2,236 student survey responses.",
      "Leakage-controlled design: excluded all nine outcome-defining items and evaluated a four-model stack with 5x3 nested cross-validation.",
      "Reported metrics against a majority baseline (accuracy 0.621 vs 0.621; ROC-AUC 0.480); paper forthcoming.",
    ],
  },
  certifications: [
    "IBM Full-Stack JavaScript Developer Professional Certificate (Coursera)",
    "Blockchain, Ethereum & Solidity Development (Udemy)",
  ],
  skills: [
    { group: "Programming Languages", items: "Python, TypeScript, JavaScript, SQL, Kotlin, Java, C#, C++" },
    { group: "Backend & Databases", items: "FastAPI, Node.js, Express, NestJS, REST APIs, PostgreSQL, MongoDB, Redis, Prisma" },
    { group: "Frontend & Mobile", items: "React, Next.js, Redux Toolkit, Tailwind CSS, HTML5, CSS3, Android, Jetpack Compose" },
    { group: "Testing & Tools", items: "pytest, Jest, Vitest, Playwright, Supertest, Git, Docker Compose, Vercel, Render" },
    { group: "AI / ML", items: "Machine Learning, Deep Learning, NLP, OCR, PyTorch, Hugging Face, scikit-learn, CatBoost, OpenCV" },
  ],
  honors: [
    { name: "5× Dean's Award Recipient & AIUB Merit Scholar", detail: "Awarded 70% tuition waiver for academic excellence alongside 5 consecutive Dean's Award recognitions.", period: "2022 - 2026" },
    { name: "The Duke of Edinburgh's Bronze Award", detail: "Completed rigorous requirements encompassing community service, skill development and expedition tasks.", period: "2025 - 2026" },
  ],
  leadership: [
    { role: "Student Activity Coordinator", org: "Space Innovation Camp", period: "2022 - 2025", detail: "Coordinated student activities and robotics and UAV workshops across three years." },
    { role: "Public Relations Representative", org: "WRO Bangladesh", period: "2023 - 2024", detail: "Coordinated media communications and logistics for national robotics competitions." },
  ],
  references: [
    {
      name: "Md. Nazmul Hossain",
      role: "Assistant Professor, Dept. of CSE, AIUB",
      extra: "PhD Candidate & Casual Academic Staff, ACU, Australia",
      email: "mdnazmul.hossain@myacu.edu.au",
    },
    {
      name: "Tawhid Hasan",
      role: "Senior Software Engineer",
      org: "Bangladesh Software Solution (BSS)",
      email: "tawhidhasan44@gmail.com",
    },
  ],
} as const;
