import { ArrowRight } from "lucide-react"

const columns = [
  {
    title: "For candidates",
    links: ["Search jobs", "Government jobs", "Remote jobs", "Internships", "AI resume builder"],
  },
  {
    title: "For employers",
    links: ["Post a job", "Employer dashboard", "Recruiter copilot", "Verified badge", "Pricing"],
  },
  {
    title: "Company",
    links: ["About", "Contact", "Privacy policy", "Terms", "Trust & safety"],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      {/* CTA band */}
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        <div className="rounded-3xl border border-primary/30 bg-primary/5 p-6 md:p-12">
          <h2 className="font-display text-3xl font-black text-balance md:text-5xl">
            Your next role is already posted
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
            Create a free profile and get ranked matches plus real-time alerts. No fees, no premium tier, no catch.
          </p>

          <form
            className="mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
            action="/jobs"
          >
            <label className="flex-1">
              <span className="sr-only">Email address</span>
              <input
                type="email"
                required
                placeholder="you@email.com"
                className="h-13 w-full rounded-2xl border border-border bg-background/70 px-4 text-sm outline-none placeholder:text-muted-foreground focus:ring-1 focus:ring-ring"
              />
            </label>
            <button
              type="submit"
              className="group flex h-13 items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/85"
            >
              Get started free
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <p className="font-display text-lg font-black text-primary">NextGen AI Jobs</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Intelligence for every career. Free for job seekers, forever.
              </p>
            </div>

            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="text-sm font-semibold">{column.title}</h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} NextGen AI Jobs. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">
              Listings aggregated from public sources and verified employers.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
