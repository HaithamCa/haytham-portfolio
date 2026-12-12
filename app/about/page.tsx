import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Hytham Defrawy — Full-Stack Software Developer specializing in React, TypeScript, Node.js, C#/.NET, and PostgreSQL.",
};

const SKILL_CATEGORIES = [
  {
    category: "Programming Languages",
    skills: ["JavaScript (ES6+)", "TypeScript", "C#", "SQL", "Ruby"],
  },
  {
    category: "Front-End Development",
    skills: [
      "React",
      "Next.js",
      "Redux",
      "Material-UI",
      "Bootstrap",
      "Tailwind CSS",
      "HTML5 & CSS3",
      "SCSS",
    ],
  },
  {
    category: "Back-End Development",
    skills: [
      "Node.js",
      "Express.js",
      "ASP.NET MVC",
      "Ruby on Rails",
      "REST APIs",
      "GraphQL",
      "Authentication & Authorization",
    ],
  },
  {
    category: "Databases & Cloud",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "SQL Server",
      "Google Cloud Platform (GCP)",
      "Stripe API",
      "Supabase",
      "Cloudflare",
      "Azure Fundamentals",
    ],
  },
  {
    category: "Testing & Quality Assurance",
    skills: [
      "Jest",
      "Cypress",
      "Mocha",
      "Chai",
      "RSpec",
      "Postman",
      "Storybook",
    ],
  },
  {
    category: "Tools & Methodologies",
    skills: [
      "Git & GitHub",
      "CI/CD",
      "Agile & Scrum",
      "Sprint Planning",
      "Entity Framework",
      "NPM",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-wider text-[var(--accent)]">
          About Me
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Hytham Defrawy
        </h1>

        <div className="mt-6 space-y-4 leading-relaxed text-[var(--muted)]">
          <p>
            I&apos;m a Full-Stack Software Developer based in Mississauga /
            Toronto, Ontario with 3+ years of experience developing modern web
            applications using React, TypeScript, JavaScript, Node.js, C#/.NET,
            and relational and NoSQL databases.
          </p>
          <p>
            My work spans building responsive user interfaces, architecting REST
            and GraphQL APIs, implementing secure authentication and
            authorization, and integrating third-party services including Stripe
            payment workflows and Google Cloud Platform.
          </p>
          <p>
            I&apos;ve contributed to fintech and Web3 analytics dashboards,
            AI-powered EdTech platforms, e-commerce and Learning Management
            Systems (LMS), recruitment platforms, and automated E2E testing
            suites.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/experience"
            className="inline-flex items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            View experience &amp; reviews
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold transition-colors hover:bg-[var(--surface-hover)]"
          >
            Get in touch
          </Link>
        </div>
      </div>

      {/* Categorized Technical Skills Grid */}
      <section className="mt-16" aria-labelledby="skills-heading">
        <h2
          id="skills-heading"
          className="text-xl font-semibold tracking-tight"
        >
          Technical Skills
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <h3 className="text-sm font-semibold text-[var(--foreground)]">
                {group.category}
              </h3>
              <ul className="mt-3.5 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-0.5 text-xs text-[var(--muted)]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
