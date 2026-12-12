import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";
import { RiipenReviews } from "@/components/riipen-reviews";

const CORE_SERVICES = [
  {
    title: "Full-Stack Web Applications",
    description:
      "Responsive, accessible front-end interfaces and end-to-end web apps built with React, Next.js, TypeScript, Redux, and modern CSS.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <rect width="18" height="14" x="3" y="4" rx="2" />
        <path d="M8 20h8" />
        <path d="M12 18v2" />
        <path d="m10 9-2 2 2 2" />
        <path d="m14 9 2 2-2 2" />
      </svg>
    ),
  },
  {
    title: "Backend APIs & Cloud Payments",
    description:
      "Secure REST & GraphQL APIs, Node.js/Express, ASP.NET MVC, PostgreSQL/MongoDB/SQL Server, Stripe Checkout workflows, and Google Cloud Platform.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 18 0V5" />
        <path d="M3 12a9 3 0 0 0 18 0" />
      </svg>
    ),
  },
  {
    title: "AI Workflows & Automated QA",
    description:
      "OpenAI/ChatGPT features with prompt engineering, 40%+ frontend performance optimization, and automated E2E testing suites with Cypress, Mocha, and Chai.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M12 2v4" />
        <path d="m16.2 7.8 2.9-2.9" />
        <path d="M18 12h4" />
        <path d="m16.2 16.2 2.9 2.9" />
        <path d="M12 18v4" />
        <path d="m4.9 19.1 2.9-2.9" />
        <path d="M2 12h4" />
        <path d="m4.9 4.9 2.9 2.9" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
];

export default async function Home() {
  const featured = await getFeaturedProjects();

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      {/* Hero Section */}
      <section className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--muted)]">
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          <span>Mississauga, ON · Available for Full-Stack Roles &amp; Projects</span>
        </div>

        <p className="mt-5 text-sm font-medium uppercase tracking-wider text-[var(--accent)]">
          Full-Stack Software Developer
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
          Hytham Defrawy
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-[var(--muted)]">
          I build fast, accessible web applications, scalable REST &amp; GraphQL
          APIs, and cloud-backed products using React, TypeScript, Node.js,
          C#/.NET, and PostgreSQL. Over the past 3+ years, I&apos;ve delivered
          10+ client projects and industry engagements across fintech, EdTech AI,
          and e-commerce.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-md bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            View live projects
          </Link>
          <Link
            href="/experience"
            className="inline-flex items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Experience &amp; Reviews
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-md border border-[var(--border)] px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Book a conversation
          </Link>
        </div>
      </section>

      {/* 3-Column Services / Core Capabilities Grid */}
      <section className="mt-20" aria-labelledby="services-heading">
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="services-heading"
            className="text-xl font-semibold tracking-tight"
          >
            What I Build
          </h2>
          <Link
            href="/about"
            className="text-sm font-medium text-[var(--accent)] hover:underline"
          >
            Full tech stack →
          </Link>
        </div>

        <ul className="mt-6 grid gap-5 sm:grid-cols-3">
          {CORE_SERVICES.map((service) => (
            <li
              key={service.title}
              className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--accent)]/60"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] text-[var(--accent)]">
                {service.icon}
              </span>
              <h3 className="mt-4 text-base font-semibold tracking-tight text-[var(--foreground)]">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Featured Work Section */}
      {featured.length > 0 && (
        <section className="mt-20" aria-labelledby="featured-heading">
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="featured-heading"
              className="text-xl font-semibold tracking-tight"
            >
              Featured work
            </h2>
            <Link
              href="/projects"
              className="text-sm font-medium text-[var(--accent)] hover:underline"
            >
              View all →
            </Link>
          </div>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2">
            {featured.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Google Reviews-Style Riipen Employer Feedbacks */}
      <RiipenReviews />
    </div>
  );
}
