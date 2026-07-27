"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Send, Sparkles, X } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

const SUGGESTIONS = [
  "Remote jobs for a fresher",
  "How do I improve my resume?",
  "Government jobs for 12th pass",
]

export function AiAssistant() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [pending, setPending] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hi! I'm your career assistant. Ask me about roles, resumes, salaries or interview prep.",
    },
  ])
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, pending])

  async function send(text: string) {
    const trimmed = text.trim()
    if (!trimmed || pending) return

    const userMessage: Message = { id: crypto.randomUUID(), role: "user", content: trimmed }
    const history = [...messages, userMessage]
    setMessages(history)
    setInput("")
    setPending(true)

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map(({ role, content }) => ({ role, content })),
        }),
      })
      const data = (await res.json()) as { reply?: string }
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.reply ?? "I could not reach the model just now. Please try again.",
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "Network error — check your connection and try again.",
        },
      ])
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close career assistant" : "Open career assistant"}
        className="fixed right-4 bottom-4 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 md:right-6 md:bottom-6"
      >
        {open ? <X size={22} /> : <Sparkles size={22} />}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="Career assistant"
            className="fixed inset-x-3 bottom-22 z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-3xl border border-border bg-card/95 backdrop-blur-2xl sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-96"
          >
            <header className="flex items-center gap-2.5 border-b border-border px-4 py-3.5">
              <span className="flex size-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Sparkles size={15} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">Career Assistant</p>
                <p className="text-[11px] text-muted-foreground">Powered by NextGen AI</p>
              </div>
            </header>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4">
              <ul className="flex flex-col gap-3">
                {messages.map((message) => (
                  <li
                    key={message.id}
                    className={message.role === "user" ? "flex justify-end" : "flex justify-start"}
                  >
                    <p
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                        message.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      {message.content}
                    </p>
                  </li>
                ))}
                {pending ? (
                  <li className="flex justify-start">
                    <p className="rounded-2xl bg-secondary px-3.5 py-2.5 text-sm text-muted-foreground">Thinking…</p>
                  </li>
                ) : null}
              </ul>

              {messages.length === 1 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                send(input)
              }}
              className="flex items-center gap-2 border-t border-border p-3"
            >
              <label className="flex-1">
                <span className="sr-only">Message</span>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.nativeEvent.isComposing && e.keyCode !== 229) {
                      e.preventDefault()
                      send(input)
                    }
                  }}
                  placeholder="Ask about jobs, resumes, salaries…"
                  className="h-11 w-full rounded-xl bg-background/70 px-3.5 text-sm outline-none placeholder:text-muted-foreground focus:ring-1 focus:ring-ring"
                />
              </label>
              <button
                type="submit"
                disabled={pending || !input.trim()}
                aria-label="Send message"
                className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-opacity disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
