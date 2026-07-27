"use client"

import { useMemo, useState } from "react"
import { ArrowRight } from "lucide-react"
import { JOBS } from "@/lib/jobs"
import { JobCard } from "./job-card"

const tabs = ["All", "Remote", "Government", "Internship", "Fresher"] as const

export function TrendingJobs() {
  const [active, setActive] = useState<(typeof tabs)[number]>("All")

  const visible = useMemo(() => {
    const list = JOBS.filter((job) => {
      if (active === "All") return true
      if (active === "Remote") return job.workMode === "Remote"
      if (active === "Government") return job.sector === "Government"
      if (active === "Internship") return job.employmentType === "Internship"
      return job.experience === "Fresher"
    })
    return list.sort((a, b) => b.matchScore - a.matchScore).slice(0, 6)
  }, [active])

  return (
    <section id="jobs" className="border-t border-border py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-widest text-primary uppercase">Trending now</span>
          <h2 className="font-display mt-3 text-3xl font-black text-balance md:text-5xl">
            Roles matched to you today
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Ranked by our semantic matching engine — not by who paid the most for placement.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter trending jobs"
          className="mt-8 -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={active === tab}
              onClick={() => setActive(tab)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                active === tab
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visible.map((job, i) => (
            <JobCard key={job.id} job={job} index={i} />
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="mt-8 rounded-3xl border border-border bg-card/40 p-8 text-center text-sm text-muted-foreground">
            No roles in this category right now. Set an alert and we&apos;ll notify you within minutes of a new posting.
          </p>
        ) : null}

        <div className="mt-10 flex justify-center">
          <a
            href="/jobs"
            className="group inline-flex items-center gap-2 rounded-2xl border border-border px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-secondary"
          >
            Browse all openings
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
