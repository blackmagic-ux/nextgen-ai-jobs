"use client"

import { motion } from "framer-motion"
import { ArrowRight, Briefcase, Building2, MapPin, Search, Sparkles, Users } from "lucide-react"

const stats = [
  { icon: Briefcase, value: "2M+", label: "Open Jobs" },
  { icon: Building2, value: "120K+", label: "Companies" },
  { icon: Users, value: "25M+", label: "Candidates" },
  { icon: Sparkles, value: "150+", label: "Countries" },
]

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 md:pt-40 md:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top,var(--accent)_0%,transparent_65%)] opacity-25"
      />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-start"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5">
            <Sparkles className="text-primary" size={16} />
            <span className="text-xs font-medium text-primary md:text-sm">AI Powered Career Platform</span>
          </div>

          <h1 className="font-display mt-6 text-4xl leading-tight font-black text-balance sm:text-5xl md:mt-8 md:text-6xl lg:text-7xl">
            Find Your
            <span className="block text-primary">Dream Career</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:mt-8 md:text-xl">
            Discover millions of verified jobs worldwide using AI. Resume analysis, interview preparation, career
            roadmaps, salary prediction and intelligent job matching — all in one place.
          </p>
        </motion.div>

        {/* Search card */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          action="/jobs"
          className="mt-10 rounded-3xl border border-border bg-card/60 p-4 backdrop-blur-2xl md:mt-14 md:p-6"
        >
          <div className="grid gap-3 lg:grid-cols-4">
            <label className="flex items-center gap-3 rounded-2xl bg-background/60 px-4">
              <Search className="shrink-0 text-primary" size={18} />
              <span className="sr-only">Job title</span>
              <input
                placeholder="Job title or keyword"
                className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </label>

            <label className="flex items-center gap-3 rounded-2xl bg-background/60 px-4">
              <MapPin className="shrink-0 text-primary" size={18} />
              <span className="sr-only">Location</span>
              <input
                placeholder="Location"
                className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </label>

            <label className="flex items-center rounded-2xl bg-background/60 px-4">
              <span className="sr-only">Experience</span>
              <select className="h-14 w-full bg-transparent text-sm text-muted-foreground outline-none">
                <option>Experience</option>
                <option>Fresher</option>
                <option>1-3 Years</option>
                <option>3-5 Years</option>
                <option>5+ Years</option>
              </select>
            </label>

            <button
              type="submit"
              className="h-14 rounded-2xl bg-primary font-semibold text-primary-foreground transition-colors hover:bg-primary/85"
            >
              Search Jobs
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground">Trending:</span>
            {["ML Engineer", "Prompt Engineer", "Data Scientist", "AI Product Manager"].map((tag) => (
              <button
                key={tag}
                type="button"
                className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              >
                {tag}
              </button>
            ))}
          </div>
        </motion.form>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 gap-4 md:mt-20 lg:grid-cols-4 lg:gap-6">
          {stats.map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-border bg-card/50 p-5 md:p-8"
            >
              <item.icon className="text-primary" size={22} />
              <h2 className="font-display mt-4 text-3xl font-black md:text-5xl">{item.value}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{item.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row md:mt-14">
          <a
            href="/jobs"
            className="group flex items-center justify-center gap-3 rounded-2xl bg-primary px-7 py-4 text-base font-bold text-primary-foreground transition-colors hover:bg-primary/85"
          >
            Explore AI Jobs
            <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} aria-hidden="true" />
          </a>
          <a
            href="#ai-tools"
            className="rounded-2xl border border-border px-7 py-4 text-center text-base font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            Upload Your Resume
          </a>
        </div>
      </div>
    </section>
  )
}
