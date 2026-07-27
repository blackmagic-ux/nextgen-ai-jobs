"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "The resume analyzer told me exactly which four keywords I was missing. Three interviews the following week after two months of silence.",
    name: "Priya Nair",
    role: "Data Analyst · Bengaluru",
    initials: "PN",
  },
  {
    quote:
      "I finished ITI and thought nothing online was for me. The diploma filter surfaced 40 plant jobs within 30km of my town.",
    name: "Rahul Meena",
    role: "Maintenance Technician · Jaipur",
    initials: "RM",
  },
  {
    quote:
      "As a recruiter the ranked shortlist saved my team about eleven hours a week. The screening notes are genuinely useful.",
    name: "Daniel Osei",
    role: "Talent Lead · Remote",
    initials: "DO",
  },
]

export function Testimonials() {
  return (
    <section id="companies" className="border-t border-border py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-widest text-primary uppercase">Outcomes</span>
          <h2 className="font-display mt-3 text-3xl font-black text-balance md:text-5xl">
            Careers that actually moved
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-3 lg:gap-6">
          {testimonials.map((item, i) => (
            <motion.figure
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="flex flex-col rounded-3xl border border-border bg-card/50 p-6 md:p-8"
            >
              <Quote className="text-primary/50" size={22} aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                {item.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span className="font-display flex size-9 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {item.initials}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{item.name}</span>
                  <span className="block text-xs text-muted-foreground">{item.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
