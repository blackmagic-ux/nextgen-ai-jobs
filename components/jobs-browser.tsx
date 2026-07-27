"use client"

import { useMemo, useState } from "react"
import { MapPin, Search, SlidersHorizontal } from "lucide-react"
import { filterJobs, getJobs } from "@/lib/jobs"
import { DEFAULT_FILTERS, type JobFilters } from "@/lib/types"
import { JobCard } from "./job-card"
import { JobFiltersPanel } from "./job-filters"

export function JobsBrowser() {
  const [filters, setFilters] = useState<JobFilters>(DEFAULT_FILTERS)
  const [showFilters, setShowFilters] = useState(false)

  const jobs = useMemo(() => filterJobs(getJobs(), filters), [filters])

  return (
    <div className="mx-auto max-w-7xl px-4 pt-24 pb-20 md:px-6 md:pt-32">
      <header>
        <span className="text-xs font-semibold tracking-widest text-primary uppercase">Job search</span>
        <h1 className="font-display mt-3 text-3xl font-black text-balance md:text-5xl">
          Every verified opening, one search
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          Free to apply, always. Results are ranked by semantic match against your profile.
        </p>
      </header>

      {/* Search bar */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="mt-8 rounded-3xl border border-border bg-card/50 p-3 backdrop-blur-xl md:p-4"
      >
        <div className="grid gap-2.5 md:grid-cols-[1fr_1fr_auto]">
          <label className="flex items-center gap-2.5 rounded-2xl bg-background/60 px-4">
            <Search className="shrink-0 text-primary" size={17} aria-hidden="true" />
            <span className="sr-only">Job title, company or skill</span>
            <input
              value={filters.query}
              onChange={(e) => setFilters({ ...filters, query: e.target.value })}
              placeholder="Job title, company or skill"
              className="h-13 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </label>

          <label className="flex items-center gap-2.5 rounded-2xl bg-background/60 px-4">
            <MapPin className="shrink-0 text-primary" size={17} aria-hidden="true" />
            <span className="sr-only">Location</span>
            <input
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              placeholder="City or country"
              className="h-13 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </label>

          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            aria-expanded={showFilters}
            className="flex h-13 items-center justify-center gap-2 rounded-2xl border border-border px-5 text-sm font-semibold transition-colors hover:bg-secondary lg:hidden"
          >
            <SlidersHorizontal size={16} aria-hidden="true" />
            Filters
          </button>
        </div>
      </form>

      <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className={showFilters ? "block" : "hidden lg:block"}>
          <div className="lg:sticky lg:top-28">
            <JobFiltersPanel filters={filters} onChange={setFilters} resultCount={jobs.length} />
          </div>
        </div>

        <div>
          {jobs.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
              {jobs.map((job, i) => (
                <JobCard key={job.id} job={job} index={i} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-border bg-card/40 p-10 text-center">
              <h2 className="font-display text-lg font-bold">No matches yet</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Try widening a filter, or create an alert and we&apos;ll notify you within minutes of a matching post.
              </p>
              <button
                type="button"
                onClick={() => setFilters(DEFAULT_FILTERS)}
                className="mt-6 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
