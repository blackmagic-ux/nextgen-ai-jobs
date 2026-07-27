import { generateText } from "ai"
import { JOBS, formatSalary } from "@/lib/jobs"

export const maxDuration = 30

interface IncomingMessage {
  role: "user" | "assistant"
  content: string
}

const MAX_MESSAGES = 20
const MAX_CHARS = 1500

const INSTRUCTIONS = `You are the NextGen AI Jobs career assistant.
You help job seekers of every background — 10th pass, 12th pass, ITI and diploma holders,
graduates, engineers, freelancers and senior professionals.

Rules:
- Be concise. Two to four short sentences, or a tight list of at most four bullets.
- Applying on NextGen AI Jobs is always free. Never suggest a paid tier or paid application.
- Never invent a company, salary figure or deadline. If you do not know, say so.
- If a listing sounds like it charges a fee for a job, warn the user it is likely a scam.
- Do not ask for or store personal identifiers such as ID numbers or bank details.`

/** Compact catalogue snapshot so the model can ground answers in real listings. */
function jobContext(): string {
  return JOBS.map(
    (job) =>
      `- ${job.title} @ ${job.company} | ${job.location} | ${job.workMode} | ${job.sector} | ${job.employmentType} | ${job.experience} | ${job.education} | ${formatSalary(job)}`,
  ).join("\n")
}

/**
 * Deterministic fallback used when no model credentials are configured,
 * so the assistant still answers usefully in local development.
 */
function fallbackReply(question: string): string {
  const q = question.toLowerCase()

  if (q.includes("resume") || q.includes("cv")) {
    return "Run your resume through the AI analyzer for an ATS score and keyword gaps. Mirror the exact wording of the job description, lead each bullet with a measurable outcome, and keep it to one page under three years of experience."
  }
  if (q.includes("remote") || q.includes("work from home")) {
    const remote = JOBS.filter((j) => j.workMode === "Remote").slice(0, 3)
    return `There are ${JOBS.filter((j) => j.workMode === "Remote").length} remote roles in your feed. Top matches: ${remote.map((j) => `${j.title} at ${j.company}`).join("; ")}. Filter by "Remote" on the Jobs page to see them all.`
  }
  if (q.includes("government") || q.includes("sarkari")) {
    const gov = JOBS.filter((j) => j.sector === "Government")
    return `Government listings are verified against official portals before publishing. Current openings include ${gov.map((j) => j.title).join(" and ")}. Use the education filter to see posts open to 10th and 12th pass candidates.`
  }
  if (q.includes("salary") || q.includes("pay") || q.includes("negotiat")) {
    return "Check the salary prediction tool for your role, region and experience band before negotiating. Anchor on the upper half of the predicted range and quote a specific number rather than a range."
  }
  if (q.includes("interview")) {
    return "Use the AI interviewer to practise out loud — it scores structure, specificity and filler words. Prepare three STAR stories you can adapt to most behavioural questions."
  }
  if (q.includes("fresher") || q.includes("no experience")) {
    const fresher = JOBS.filter((j) => j.experience === "Fresher").slice(0, 3)
    return `Fresher-friendly openings right now: ${fresher.map((j) => `${j.title} at ${j.company}`).join("; ")}. Projects and certifications count as experience — add them to your profile so matching picks them up.`
  }

  return "I can help with job search, resume feedback, salary benchmarks, interview prep and skill roadmaps. Tell me your education level and the kind of work you want, and I'll point you at matching listings."
}

export async function POST(req: Request) {
  let body: { messages?: IncomingMessage[] }

  try {
    body = await req.json()
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 })
  }

  const incoming = Array.isArray(body.messages) ? body.messages : []
  if (incoming.length === 0) {
    return Response.json({ error: "messages is required." }, { status: 400 })
  }

  // Basic input hardening: cap history length and per-message size.
  const messages = incoming
    .slice(-MAX_MESSAGES)
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }))

  const lastUser = [...messages].reverse().find((m) => m.role === "user")?.content ?? ""

  if (!process.env.AI_GATEWAY_API_KEY && !process.env.VERCEL_OIDC_TOKEN) {
    return Response.json({ reply: fallbackReply(lastUser), mode: "fallback" })
  }

  try {
    const { text } = await generateText({
      model: "openai/gpt-5-mini",
      instructions: `${INSTRUCTIONS}\n\nCurrent listings you may reference:\n${jobContext()}`,
      messages,
    })

    return Response.json({ reply: text, mode: "model" })
  } catch (error) {
    console.log("[v0] assistant generateText failed:", error instanceof Error ? error.message : error)
    return Response.json({ reply: fallbackReply(lastUser), mode: "fallback" })
  }
}
