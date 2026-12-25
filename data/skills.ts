export interface SkillGroup {
  label: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    skills: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Astro",
      "Tailwind CSS",
      "Vite",
      "Redux",
      "TanStack Query",
      "React Router",
      "React Hook Form",
      "Zod",
      "shadcn/ui",
      "Recharts",
      "Framer Motion",
      "GSAP",
      "Three.js",
      "dnd-kit",
    ],
  },
  {
    label: "Backend",
    skills: [
      "Node.js",
      "Express",
      "NestJS",
      "Fastify",
      "FastAPI",
      "ASP.NET Core",
      "PHP",
      "Prisma",
      "SQLAlchemy",
      "Alembic",
      "Pydantic",
      "Mongoose",
      "Redis Streams",
      "JWT Auth",
      "Twilio",
      "REST",
    ],
  },
  {
    label: "AI / ML",
    skills: [
      "Python",
      "PyTorch",
      "CatBoost",
      "Scikit-learn",
      "Hugging Face",
      "Transformers",
      "OpenCV",
      "Pandas",
      "NumPy",
      "Seed-VC",
      "OCR",
      "NLTK",
      "Matplotlib",
      "Plotly",
      "Streamlit",
      "Jupyter",
      "SHAP / LIME",
    ],
  },
  {
    label: "Mobile & Desktop",
    skills: [
      "Kotlin",
      "Jetpack Compose",
      "Hilt",
      "Retrofit",
      "CameraX",
      "ML Kit",
      "Java",
      "Java Swing",
      "C#",
      "WinForms",
      "C++",
      "OpenGL",
    ],
  },
  {
    label: "Data & Storage",
    skills: [
      "SQL",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "SQL Server",
      "Oracle",
      "SQLite",
      "Supabase",
      "Neon",
      "Cloudflare R2",
      "Cloudinary",
    ],
  },
  {
    label: "DevOps & Tooling",
    skills: [
      "Docker",
      "Git",
      "GitHub",
      "Vercel",
      "DigitalOcean",
      "SiteGround",
      "cPanel",
      "VPS Hosting",
      "Linux",
      "pytest",
      "Jest",
      "Vitest",
      "Npm Workspaces",
    ],
  },
];

export interface SkillNetworkNode {
  id: string;
  label: string;
  techs: string[];
}

export const SKILL_NETWORK: {
  center: string;
  disciplines: SkillNetworkNode[];
} = {
  center: "THE ENGINEER",
  disciplines: [
    {
      id: "research",
      label: "Research",
      techs: ["CatBoost", "Scikit-learn", "SHAP / LIME", "Pandas"],
    },
    {
      id: "ai-engineering",
      label: "AI Engineering",
      techs: ["PyTorch", "Hugging Face", "Transformers", "Seed-VC", "OCR"],
    },
    {
      id: "computer-vision",
      label: "Computer Vision",
      techs: ["OpenCV", "LBPH", "EfficientNet-B0", "Transfer Learning"],
    },
    {
      id: "machine-learning",
      label: "Machine Learning",
      techs: ["Scikit-learn", "CatBoost", "PyTorch", "NumPy", "Pandas"],
    },
    {
      id: "databases",
      label: "Databases",
      techs: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Prisma"],
    },
    {
      id: "frontend",
      label: "Frontend",
      techs: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite", "Framer Motion"],
    },
    {
      id: "mobile",
      label: "Mobile",
      techs: ["Kotlin", "Jetpack Compose", "Hilt", "Retrofit", "CameraX", "ML Kit"],
    },
    {
      id: "backend",
      label: "Backend",
      techs: ["FastAPI", "Node.js", "Express", "NestJS", "Fastify", "Redis Streams", "Docker"],
    },
    {
      id: "nlp",
      label: "Natural Language Processing",
      techs: ["Transformers", "BERT", "Hugging Face", "TF-IDF"],
    },
  ],
};
