import type { Metadata } from "next";
import { Download, ExternalLink } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ui/Reveal";
import { resume } from "@/data/resume";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Full résumé of ${SITE.name}: Full-Stack Software Engineer | Architecture to Production. Downloadable PDF.`,
  alternates: { canonical: "/resume" },
  // Own openGraph block: otherwise the layout's og:url (the homepage) is
  // inherited and link previews such as LinkedIn resolve to the homepage.
  openGraph: {
    type: "profile",
    url: "/resume",
    siteName: SITE.name,
    title: `Résumé · ${SITE.name}`,
    description: "One-page résumé: experience, projects and skills.",
    images: [{ url: "/images/og/resume.jpg", width: 1200, height: 630, alt: `Résumé of ${SITE.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Résumé · ${SITE.name}`,
    description: "One-page résumé: experience, projects and skills.",
    images: ["/images/og/resume.jpg"],
  },
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <section className="mt-9 first:mt-0">
        {/* A thin indigo line with a slow light running along it. The sweep is
            hidden for reduced-motion users, who just see the static line. */}
        <div
          aria-hidden="true"
          className="relative h-px w-full overflow-hidden bg-gradient-to-r from-accent/10 via-accent/40 to-accent/10"
        >
          <span className="animate-trace-sweep absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-accent-hover to-transparent motion-reduce:hidden" />
        </div>
        <h2 className="mt-5 font-display text-xl font-bold uppercase tracking-[0.06em] text-text-primary sm:text-2xl">
          {title}
        </h2>
        <div className="mt-4">{children}</div>
      </section>
    </Reveal>
  );
}

export default function ResumePage() {
  return (
    <>
      <PageHeader
        eyebrow="[ 09 ] · Résumé"
        title="The source of truth."
        lede="Everything on this site traces back to this document. Download it or read it inline below."
        wideLede
      />

      <section className="container-site py-8 sm:py-10">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="/Sajidur_Rahman_Sajid_Resume.pdf"
                download="Sajidur_Rahman_Sajid_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 font-mono text-xs font-medium text-accent-ink transition-colors hover:bg-accent/90"
              >
                <Download className="h-3.5 w-3.5" /> Download Résumé (PDF)
              </a>
              <a
                href={`mailto:${SITE.email}?subject=Resume request`}
                className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-4 py-2 font-mono text-xs font-medium text-text-primary transition-colors hover:border-accent/50"
              >
                Request a tailored version <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </Reveal>

          <div className="card-surface mt-6 p-5 sm:p-8">
            <Section title="About">
              <p className="text-xs sm:text-sm leading-relaxed text-text-secondary">{resume.about}</p>
            </Section>

            <Section title="Experience">
              <div className="space-y-4">
                {resume.experience.map((exp) => (
                  <div key={exp.org}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold text-text-primary text-xs sm:text-sm">
                        <a href={exp.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          {exp.org}
                        </a>
                      </h3>
                      <span className="font-mono text-[0.6875rem] text-text-muted">{exp.period}</span>
                    </div>
                    <p className="font-mono text-xs text-accent">
                      {exp.role} · {exp.location}
                    </p>
                    <ul className="mt-1.5 space-y-1">
                      {exp.points.map((p) => (
                        <li key={p} className="flex gap-2 text-xs leading-normal text-text-secondary">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Projects">
              <div className="space-y-4">
                {resume.projects.map((proj) => (
                  <div key={proj.name}>
                    <h3 className="font-semibold text-text-primary text-xs sm:text-sm">
                      {proj.link ? (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-accent hover:underline"
                        >
                          {proj.name}
                        </a>
                      ) : (
                        proj.name
                      )}
                    </h3>
                    <p className="font-mono text-[0.6875rem] text-text-muted">{proj.stack}</p>
                    <ul className="mt-1.5 space-y-1">
                      {proj.points.map((p) => (
                        <li key={p} className="flex gap-2 text-xs leading-normal text-text-secondary">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Education">
              <div className="space-y-3">
                {resume.education.map((ed) => (
                  <div key={ed.org}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold text-text-primary text-xs sm:text-sm">{ed.org}</h3>
                      <span className="font-mono text-[0.6875rem] text-text-muted">{ed.period}</span>
                    </div>
                    <p className="text-xs text-text-secondary">
                      {ed.degree} · <span className="text-accent">{ed.detail}</span>
                    </p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Thesis & Research">
              <h3 className="font-semibold text-text-primary text-xs sm:text-sm">{resume.thesis.name}</h3>
              <p className="font-mono text-[0.6875rem] text-text-muted">{resume.thesis.stack}</p>
              <ul className="mt-1.5 space-y-1">
                {resume.thesis.points.map((p) => (
                  <li key={p} className="flex gap-2 text-xs leading-normal text-text-secondary">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Certifications & Training">
              <ul className="space-y-1">
                {resume.certifications.map((c) => (
                  <li key={c} className="flex gap-2 text-xs leading-normal text-text-secondary">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {c}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Technical Skills">
              <div className="space-y-2">
                {resume.skills.map((s) => (
                  <p key={s.group} className="text-xs leading-normal text-text-secondary">
                    <span className="font-semibold text-text-primary">{s.group}:</span>{" "}
                    {s.items}
                  </p>
                ))}
              </div>
            </Section>

            <Section title="Honors & Awards">
              <div className="space-y-3">
                {resume.honors.map((h) => (
                  <div key={h.name}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold text-text-primary text-xs sm:text-sm">{h.name}</h3>
                      <span className="font-mono text-[0.6875rem] text-text-muted">{h.period}</span>
                    </div>
                    <p className="mt-0.5 text-xs leading-normal text-text-secondary">{h.detail}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Leadership & Activities">
              <div className="space-y-3">
                {resume.leadership.map((l) => (
                  <div key={l.role}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold text-text-primary text-xs sm:text-sm">{l.role}</h3>
                      <span className="font-mono text-[0.6875rem] text-text-muted">{l.period}</span>
                    </div>
                    <p className="font-mono text-xs text-accent">{l.org}</p>
                    <p className="mt-0.5 text-xs leading-normal text-text-secondary">{l.detail}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="References">
              <div className="grid gap-3 sm:grid-cols-2">
                {resume.references.map((ref) => (
                  <div key={ref.name} className="rounded-lg border border-line bg-surface p-3.5">
                    <h3 className="font-semibold text-text-primary text-xs sm:text-sm">{ref.name}</h3>
                    <p className="mt-0.5 text-xs text-text-secondary">{ref.role}</p>
                    {"extra" in ref && ref.extra ? (
                      <p className="text-xs text-text-muted">{ref.extra}</p>
                    ) : "org" in ref && ref.org ? (
                      <p className="text-xs text-text-muted">{ref.org}</p>
                    ) : null}
                    <a
                      href={`mailto:${ref.email}`}
                      className="mt-1.5 inline-block font-mono text-[0.6875rem] text-accent hover:underline"
                    >
                      {ref.email}
                    </a>
                  </div>
                ))}
              </div>
            </Section>
          </div>
        </div>
      </section>
    </>
  );
}
