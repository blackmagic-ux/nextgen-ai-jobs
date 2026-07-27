"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

const links = [
  { label: "Home", href: "/" },
  { label: "Jobs", href: "/jobs" },
  { label: "Categories", href: "/#categories" },
  { label: "AI Tools", href: "/#ai-tools" },
  { label: "Trust", href: "/#how-it-works" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-6">
        <a href="/" className="font-display text-lg font-black tracking-tight text-primary md:text-2xl">
          NextGen AI Jobs
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button className="hidden rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 sm:block">
            Login
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-xl border border-border p-2 text-foreground lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <nav aria-label="Mobile" className="border-t border-border bg-background/95 px-4 py-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <button className="w-full rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
                Login
              </button>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
