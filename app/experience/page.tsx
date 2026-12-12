import type { Metadata } from "next";
import { RiipenReviews } from "@/components/riipen-reviews";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience, Riipen employer engagements, and education of Hytham Defrawy.",
};

type ExperienceRole = {
  title: string;
  organization: string;
  location: string;
  period: string;
  bullets: string[];
  stack: string[];
  subEngagements?: {
    company: string;
    period: string;
    bullets: string[];
  }[];
};

const EXPERIENCE: ExperienceRole[] = [
  {
    title: "Freelance Full-Stack Developer",
    organization: "Upwork (Self-Employed)",
    location: "Remote",
    period: "Sep 2022 – Present",
    bullets: [
      "Completed 10+ freelance client projects, developing 20+ application features using React, TypeScript, Node.js, Next.js, Express.js, and PostgreSQL.",
      "Designed and developed full-stack application functionality integrating Google Cloud Platform (GCP) services, Stripe payment processing, and relational/NoSQL database operations.",
      "Integrated Stripe Checkout and payment confirmation across 3+ payment workflows for e-commerce and tuition-payment applications.",
      "Developed and integrated REST and GraphQL APIs with authentication, authorization, and input validation across 20+ API endpoints.",
      "Built reusable React components and responsive interfaces tailored to client workflows.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Next.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "GraphQL",
      "Stripe API",
      "Google Cloud Platform",
    ],
  },
  {
    title: "Software Developer — Project-Based Engagements",
    organization: "Riipen",
    location: "Remote",
    period: "Feb 2022 – Feb 2024",
    bullets: [
      "Partnered with multiple industry companies through Riipen to architect, develop, and ship production web and AI features.",
    ],
    subEngagements: [
      {
        company: "Ada Analytics",
        period: "Nov 2023 – Feb 2024",
        bullets: [
          "Developed front-end functionality for a fintech/Web3 analytics dashboard using React and Redux.",
          "Integrated REST APIs to retrieve and display financial and blockchain data through interactive dashboard components.",
          "Improved dashboard loading performance by 40% through dynamic imports and static generation.",
          "Contributed to A/B testing, interface improvements, and CI/CD workflows.",
        ],
      },
      {
        company: "Skild Labs",
        period: "Oct 2023 – Nov 2023",
        bullets: [
          "Contributed to the development of an EdTech application incorporating ChatGPT functionality.",
          "Applied prompt-engineering techniques to support AI-assisted application features and user interactions.",
          "Developed and refined user-interface components to integrate AI functionality into the existing application workflow.",
        ],
      },
      {
        company: "eWorx",
        period: "Feb 2022 – Jun 2022",
        bullets: [
          "Developed and enhanced e-commerce and Learning Management System (LMS) functionality using React, Node.js, and MongoDB.",
          "Modernized WordPress-based application functionality by implementing responsive React interfaces.",
          "Built multi-role features supporting students, instructors, and administrators, including Stripe payment workflows and API caching improvements.",
        ],
      },
    ],
    stack: [
      "React",
      "Redux",
      "Node.js",
      "MongoDB",
      "OpenAI / ChatGPT",
      "Stripe API",
      "CI/CD",
    ],
  },
  {
    title: "QA Tester — Website Workflows",
    organization: "Pashmotors",
    location: "Remote",
    period: "Nov 2023 – Feb 2024",
    bullets: [
      "Tested VIN and Optical Character Recognition (OCR) workflows to validate website functionality and data-processing behavior.",
      "Developed and executed automated end-to-end tests using Cypress to verify key user workflows.",
      "Used Mocha and Chai to structure test cases and validate expected application behavior.",
      "Identified and documented defects to support application quality and production reliability.",
    ],
    stack: ["Cypress", "Mocha", "Chai", "E2E Testing", "OCR Workflows"],
  },
];

const EDUCATION = [
  {
    institution: "Humber College",
    location: "Toronto, ON",
    credential: "Full Stack C#/.NET Cloud Developer Bridging Program",
    date: "Dec 2022",
    details:
      "Full-Stack Software Development, C#, .NET, ASP.NET MVC, SQL Server, Entity Framework, and Cloud Development.",
  },
  {
    institution: "Lighthouse Labs",
    location: "Toronto, ON",
    credential: "Web Development Bootcamp — Diploma",
    date: "Jan 2022",
    details:
      "Full-Stack Web Development, JavaScript, React, Node.js, Ruby on Rails, PostgreSQL, HTML, and CSS.",
  },
];

export default async function ExperiencePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <header className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-wider text-[var(--accent)]">
          Career &amp; Track Record
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Experience
        </h1>
        <p className="mt-4 text-[var(--muted)] leading-relaxed">
          3+ years of full-stack software development experience delivering
          fintech analytics, AI-enabled EdTech, e-commerce platforms, and
          automated testing workflows.
        </p>
      </header>

      {/* Work Experience Timeline */}
      <section className="mt-12 space-y-8" aria-labelledby="work-heading">
        <h2 id="work-heading" className="text-xl font-semibold tracking-tight">
          Professional Experience
        </h2>

        <ul className="space-y-6">
          {EXPERIENCE.map((role) => (
            <li
              key={`${role.organization}-${role.title}`}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-lg font-semibold text-[var(--foreground)]">
                    {role.title}
                  </h3>
                  <p className="text-sm font-medium text-[var(--accent)]">
                    {role.organization}{" "}
                    <span className="text-[var(--muted)]">
                      · {role.location}
                    </span>
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-[var(--muted)]">
                  {role.period}
                </span>
              </div>

              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--muted)]">
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              {role.subEngagements && (
                <div className="mt-6 grid gap-4 border-t border-[var(--border)] pt-6 sm:grid-cols-3">
                  {role.subEngagements.map((sub) => (
                    <div
                      key={sub.company}
                      className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-4"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="font-semibold text-[var(--foreground)]">
                          {sub.company}
                        </h4>
                        <span className="font-mono text-[11px] text-[var(--muted)]">
                          {sub.period}
                        </span>
                      </div>
                      <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--muted)]">
                        {sub.bullets.map((b) => (
                          <li key={b}>• {b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              <ul className="mt-6 flex flex-wrap gap-1.5">
                {role.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-0.5 text-xs text-[var(--muted)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {/* Education Section */}
      <section className="mt-16" aria-labelledby="education-heading">
        <h2
          id="education-heading"
          className="text-xl font-semibold tracking-tight"
        >
          Education &amp; Certifications
        </h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {EDUCATION.map((edu) => (
            <li
              key={edu.institution}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-semibold text-[var(--foreground)]">
                  {edu.institution}
                </h3>
                <span className="font-mono text-xs text-[var(--muted)]">
                  {edu.date}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-[var(--accent)]">
                {edu.credential}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">
                {edu.details}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Riipen Employer Reviews Section */}
      <RiipenReviews />
    </div>
  );
}
