"use client"

import { motion } from "framer-motion"
import { Lock, ShieldCheck, ScanSearch, Zap } from "lucide-react"

const steps = [
  {
    step: "01",
    title: "Build your profile",
    body: "Upload a resume or answer a few questions. The parser extracts your skills, education and experience into a structured profile.",
  },
  {
    step: "02",
    title: "Get ranked matches",
    body: "Every new posting is embedded and scored against your profile, so the top of your feed is genuinely the best fit.",
  },
  {
    step: "03",
    title: "Apply free, always",
    body: "One-click applications with a tailored resume variant. No fees, no premium tier, no paywalled employers.",
  },
]

const trust = [
  { icon: ShieldCheck, label: "Fake job detection", body: "Every listing scored for scam signals before it goes live." },
  { icon: Lock, label: "Encrypted at rest", body: "Your documents are encrypted and never sold to third parties." },
  { icon: ScanSearch, label: "Verified employers", body: "Company registration and address checks before badge approval." },
  { icon: Zap, label: "Alerts in minutes", body: "Real-time notifications the moment a matching role is published." },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-border py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="text-xs font-semibold tracking-widest text-primary uppercase">How it works</span>
            <h2 className="font-display mt-3 text-3xl font-black text-balance md:text-5xl">
              Three steps to your next offer
            </h2>

            <ol className="mt-8 flex flex-col gap-6">
              {steps.map((item, i) => (
                <motion.li
                  key={item.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <span className="font-display shrink-0 text-2xl font-black text-primary/40">{item.step}</span>
                  <div>
                    <h3 className="font-display text-lg font-bold">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>

          <div>
            <span className="text-xs font-semibold tracking-widest text-primary uppercase">Trust &amp; safety</span>
            <h2 className="font-display mt-3 text-3xl font-black text-balance md:text-4xl">
              Built for people who can&apos;t afford a scam
            </h2>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {trust.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="rounded-2xl border border-border bg-card/40 p-5"
                >
                  <item.icon className="text-primary" size={18} />
                  <h3 className="font-display mt-3 text-sm font-bold">{item.label}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
