"use client"

import { motion } from "framer-motion"
import {
  ArrowUpRight,
  Building2,
  GraduationCap,
  Globe2,
  Landmark,
  Laptop,
  Clock4,
  HardHat,
  Wallet,
} from "lucide-react"

const categories = [
  { icon: Landmark, title: "Government Jobs", count: "184,920", note: "Central & state, 10th pass onwards" },
  { icon: Building2, title: "Private Sector", count: "1,240,500", note: "Startups to Fortune 500" },
  { icon: Laptop, title: "Work From Home", count: "96,340", note: "Fully remote, async friendly" },
  { icon: Globe2, title: "International", count: "312,700", note: "Visa sponsorship available" },
  { icon: GraduationCap, title: "Internships", count: "48,110", note: "Paid, with PPO potential" },
  { icon: Clock4, title: "Part-time", count: "72,860", note: "Evening & weekend shifts" },
  { icon: HardHat, title: "ITI & Diploma", count: "129,450", note: "Skilled trades and plant roles" },
  { icon: Wallet, title: "Freelance", count: "58,200", note: "Project and retainer based" },
]

export function JobCategories() {
  return (
    <section id="categories" className="border-t border-border py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase">Browse by category</span>
            <h2 className="font-display mt-3 text-3xl font-black text-balance md:text-5xl">
              A path for every background
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Whether you finished 10th standard or hold a PhD, there is a verified, free-to-apply opening waiting for
              you.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 md:mt-14 lg:grid-cols-4 lg:gap-4">
          {categories.map((category, i) => (
            <motion.a
              key={category.title}
              href="/jobs"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
              className="group flex flex-col rounded-3xl border border-border bg-card/40 p-5 transition-colors hover:border-primary/40 hover:bg-card/70"
            >
              <div className="flex items-start justify-between">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <category.icon size={18} />
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-display mt-4 text-base font-bold">{category.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{category.note}</p>
              <p className="mt-4 text-sm font-semibold text-primary">{category.count} openings</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
