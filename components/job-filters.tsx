"use client"

import { SlidersHorizontal, X } from "lucide-react"
import type { JobFilters } from "@/lib/types"
import { DEFAULT_FILTERS } from "@/lib/types"

const selects = [
  {
    key: "sector" as const,
    label: "Sector",
    options: ["All", "Government", "Private", "Startup", "NGO"],
  },
  {
    key: "workMode" as const,
    label: "Work mode",
    options: ["All", "Remote", "On-site", "Hybrid"],
  },
  {
    key: "employmentType" as const,
    label: "Job type",
    options: ["All", "Full-time", "Part-time", "Internship", "Contract", "Freelance"],
  },
  {
    key: "experience" as const,
    label: "Experience",
    options: ["All", "Fresher", "1-3 Years", "3-5 Years", "5+ Years"],
  },
  {
    key: "education" as const,
    label: "Education",
    options: ["All", "10th Pass", "12th Pass", "ITI / Diploma", "Graduate", "Post Graduate"],
  },
]

const salaryBands = [
  { label: "Any salary", value: 0 },
  { label: "₹3L+ / yr", value: 300000 },
  { label: "₹6L+ / yr", value: 600000 },
  { label: "₹12L+ / yr", value: 1200000 },
  { label: "₹25L+ / yr", value: 2500000 },
]

interface Props {
  filters: JobFilters
  onChange: (next: JobFilters) => void
  resultCount: number
}

export function JobFiltersPanel({ filters, onChange, resultCount }: Props) {
  const set = <K extends keyof JobFilters>(key: K, value: JobFilters[K]) => onChange({ ...filters, [key]: value })

  const activeCount = (Object.keys(DEFAULT_FILTERS) as (keyof JobFilters)[]).filter(
    (key) => filters[key] !== DEFAULT_FILTERS[key],
  ).length

  return (
    <aside aria-label="Job filters" className="rounded-3xl border border-border bg-card/40 p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-primary" aria-hidden="true" />
          <h2 className="font-display text-sm font-bold">Refine</h2>
        </div>
        {activeCount > 0 ? (
          <button
            type="button"
            onClick={() => onChange(DEFAULT_FILTERS)}
            className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <X size={13} aria-hidden="true" />
            Clear ({activeCount})
          </button>
        ) : null}
      </div>

      <p className="mt-2 text-xs text-muted-foreground">
        {resultCount} {resultCount === 1 ? "role" : "roles"} match
      </p>

      <div className="mt-5 flex flex-col gap-4">
        {selects.map((field) => (
          <label key={field.key} className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-muted-foreground">{field.label}</span>
            <select
              value={filters[field.key]}
              onChange={(e) => set(field.key, e.target.value as never)}
              className="h-11 rounded-xl border border-border bg-background/70 px-3 text-sm outline-none focus:ring-1 focus:ring-ring"
            >
              {field.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        ))}

        <fieldset className="flex flex-col gap-2">
          <legend className="text-xs font-medium text-muted-foreground">Minimum salary</legend>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {salaryBands.map((band) => (
              <button
                key={band.value}
                type="button"
                aria-pressed={filters.minSalary === band.value}
                onClick={() => set("minSalary", band.value)}
                className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  filters.minSalary === band.value
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {band.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </aside>
  )
}
