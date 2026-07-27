"use client"

import { motion } from "framer-motion"
import { BadgeCheck, Bookmark, Clock, MapPin, Users } from "lucide-react"
import { formatSalary } from "@/lib/jobs"
import type { Job } from "@/lib/types"

export function JobCard({ job, index = 0 }: { job: Job; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.06 }}
      className="group relative flex flex-col rounded-3xl border border-border bg-card/50 p-5 backdrop-blur-sm transition-colors hover:border-primary/40 md:p-6"
    >
      <div className="flex items-start gap-3">
        <div className="font-display flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-sm font-bold text-primary">
          {job.logoText}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-display text-base leading-snug font-bold text-pretty md:text-lg">{job.title}</h3>
          <div className="mt-1 flex items-center gap-1.5">
            <span className="truncate text-sm text-muted-foreground">{job.company}</span>
            {job.companyVerified ? (
              <>
                <BadgeCheck className="shrink-0 text-primary" size={14} aria-hidden="true" />
                <span className="sr-only">Verified company</span>
              </>
            ) : null}
          </div>
        </div>

        <button
          type="button"
          aria-label={`Save ${job.title}`}
          className="shrink-0 rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
        >
          <Bookmark size={16} />
        </button>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{job.summary}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {job.skills.slice(0, 3).map((skill) => (
          <span key={skill} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">
            {skill}
          </span>
        ))}
      </div>

      <dl className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <MapPin size={13} aria-hidden="true" />
          <dt className="sr-only">Location</dt>
          <dd>{job.location}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <Users size={13} aria-hidden="true" />
          <dt className="sr-only">Applicants</dt>
          <dd>{job.applicants.toLocaleString()} applied</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock size={13} aria-hidden="true" />
          <dt className="sr-only">Posted</dt>
          <dd>{job.postedDaysAgo}d ago</dd>
        </div>
      </dl>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <div>
          <p className="font-display text-sm font-bold text-foreground">{formatSalary(job)}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {job.workMode} · {job.employmentType}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="font-display text-sm font-bold text-primary">{job.matchScore}%</p>
            <p className="text-[11px] text-muted-foreground">AI match</p>
          </div>
          <button
            type="button"
            className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85"
          >
            Apply
          </button>
        </div>
      </div>
    </motion.article>
  )
}
