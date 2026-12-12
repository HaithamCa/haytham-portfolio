import { getRiipenFeedbacks } from "@/lib/riipen";

function StarRating({ count = 5, size = "sm" }: { count?: number; size?: "sm" | "md" }) {
  const starClass = size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <div className="flex items-center gap-0.5 text-amber-400" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, index) => (
        <svg
          key={index}
          className={starClass}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export async function RiipenReviews() {
  const { profileUrl, averageRating, totalReviews, feedbacks } =
    await getRiipenFeedbacks();

  return (
    <section aria-labelledby="riipen-reviews-heading" className="mt-20">
      {/* Google Business Reviews Style Summary Header Card */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                <svg
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                    clipRule="evenodd"
                  />
                </svg>
                Verified Riipen Employer Reviews
              </span>
              <span className="text-xs text-[var(--muted)]">
                Work-Based Learning &amp; Industry Projects
              </span>
            </div>

            <h2
              id="riipen-reviews-heading"
              className="text-xl font-semibold tracking-tight sm:text-2xl"
            >
              Company &amp; Employer Feedbacks
            </h2>

            {/* Rating Bar (Google Reviews style) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-3xl font-bold tracking-tight text-[var(--foreground)]">
                {averageRating.toFixed(1)}
              </span>
              <div className="flex flex-col">
                <StarRating count={5} size="md" />
                <span className="mt-0.5 text-xs text-[var(--muted)]">
                  Based on {totalReviews} verified company engagements on Riipen
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>View Riipen Profile &amp; Feedbacks</span>
              <span aria-hidden="true">↗</span>
            </a>
            <span className="font-mono text-[11px] text-[var(--muted)]">
              app.riipen.com/users/1zEoGE9V
            </span>
          </div>
        </div>
      </div>

      {/* Individual Company Review Cards Grid */}
      <ul className="mt-6 grid gap-5 sm:grid-cols-2">
        {feedbacks.map((item) => (
          <li key={item.id}>
            <article className="flex h-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]">
              <div>
                {/* Top Reviewer / Company Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] font-mono text-sm font-bold text-[var(--accent)]"
                      aria-hidden="true"
                    >
                      {item.companyInitials}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-semibold text-[var(--foreground)]">
                          {item.company}
                        </h3>
                        <svg
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="h-4 w-4 text-[var(--accent)]"
                          aria-label="Verified Riipen Partner"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <p className="text-xs text-[var(--muted)]">
                        {item.role} · {item.industry}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Star Rating + Date Row */}
                <div className="mt-3.5 flex items-center gap-2.5">
                  <StarRating count={item.rating} size="sm" />
                  <span className="text-xs text-[var(--muted)]">
                    {item.period}
                  </span>
                </div>

                {/* Review Body */}
                <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]/90">
                  &ldquo;{item.review}&rdquo;
                </p>

                {/* Key Impact Highlights */}
                {item.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-l-2 border-[var(--accent)]/40 pl-3 text-xs text-[var(--muted)]">
                    {item.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Footer: Tech Stack + Verified Link */}
              <div className="mt-5 border-t border-[var(--border)] pt-4">
                {item.stack.length > 0 && (
                  <ul className="mb-3 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-0.5 text-[11px] text-[var(--muted)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--muted)]">
                    Posted on{" "}
                    <span className="font-medium text-[var(--foreground)]">
                      Riipen
                    </span>
                  </span>
                  <a
                    href={item.verifiedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--accent)] hover:underline"
                  >
                    Verify on Riipen ↗
                  </a>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
