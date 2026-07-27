"use client"

import { motion } from "framer-motion"
import { BrainCircuit, FileText, LineChart, MessageSquare, Route, Target } from "lucide-react"

const tools = [
  {
    icon: FileText,
    title: "AI Resume Analysis",
    description: "Instant ATS scoring, keyword gaps and rewrite suggestions tailored to each job description.",
  },
  {
    icon: Target,
    title: "Intelligent Job Matching",
    description: "Semantic matching ranks roles by your real skills, not just keywords on a page.",
  },
  {
    icon: MessageSquare,
    title: "Interview Preparation",
    description: "Practice with a voice AI interviewer and get structured feedback on every answer.",
  },
  {
    icon: LineChart,
    title: "Salary Prediction",
    description: "Know your market worth by role, region and experience before you negotiate.",
  },
  {
    icon: Route,
    title: "Career Roadmap",
    description: "A step-by-step skill plan that moves you from where you are to the role you want.",
  },
  {
    icon: BrainCircuit,
    title: "Recruiter Copilot",
    description: "Auto-screening, ranked shortlists and outreach drafts for hiring teams.",
  },
]

export function AiTools() {
  return (
    <section id="ai-tools" className="border-t border-border py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-widest text-primary uppercase">AI Toolkit</span>
          <h2 className="font-display mt-3 text-3xl font-black text-balance md:text-5xl">
            Everything you need to land the offer
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Six AI systems working together across your entire job search — from first draft of your resume to the
            final salary conversation.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {tools.map((tool, i) => (
            <motion.article
              key={tool.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group rounded-3xl border border-border bg-card/50 p-6 transition-colors hover:border-primary/40 md:p-8"
            >
              <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <tool.icon size={20} />
              </div>
              <h3 className="font-display mt-5 text-lg font-bold md:text-xl">{tool.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{tool.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
