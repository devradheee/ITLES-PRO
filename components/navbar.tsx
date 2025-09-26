"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-screen-xl px-4 md:px-6">
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2" aria-label="IELTS Pro Home">
            <span className="inline-block h-6 w-6 rounded-md bg-primary" aria-hidden="true" />
            <span className="font-semibold">IELTS Pro</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">
              Testimonials
            </Link>
            <Link href="#contact-cta" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </Link>
          </nav>

          <div className="hidden md:block">
            <Button className="min-w-32">Book a Free Demo</Button>
          </div>

          <button
            className="md:hidden inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            Menu
          </button>
        </div>

        <div id="mobile-menu" className={cn("md:hidden border-t", open ? "block" : "hidden")}>
          <nav className="flex flex-col gap-3 py-4 text-sm">
            <Link
              href="#features"
              className="px-1 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setOpen(false)}
            >
              Features
            </Link>
            <Link
              href="#testimonials"
              className="px-1 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setOpen(false)}
            >
              Testimonials
            </Link>
            <Link
              href="#contact-cta"
              className="px-1 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setOpen(false)}
            >
              Contact
            </Link>
            <Button className="mt-2">Book a Free Demo</Button>
          </nav>
        </div>
      </div>
    </header>
  )
}
