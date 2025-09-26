"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

export function ContactCTA() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState<string>("")
  const [hp, setHp] = useState<string>("") // honeypot

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (hp) return // silently drop bots
    setStatus("loading")
    setMessage("")
    const form = new FormData(e.currentTarget)
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      message: String(form.get("message") || ""),
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || "Failed to submit")
      setStatus("success")
      setMessage(data?.message || "Thanks! We’ll get back to you soon.")
      e.currentTarget.reset()
    } catch (err: any) {
      setStatus("error")
      setMessage(err?.message || "Something went wrong. Please try again.")
    }
  }

  return (
    <section id="contact-cta" aria-labelledby="contact-title" className="py-16 md:py-24">
      <div className="mx-auto max-w-screen-xl px-4 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 md:gap-12 items-start">
          <div>
            <h2 id="contact-title" className="text-pretty text-3xl font-semibold tracking-tight sm:text-4xl">
              Parlons de itlestre projet IELTS
            </h2>
            <p className="mt-3 text-muted-foreground max-w-prose">
              Avez-itlesus des questions sur nos cours, les tests blancs ou l’évaluation de score par IA ? Enitlesyez-nous un
              message et un conseiller itlesus répondra sous 24h.
            </p>
          </div>
          <form onSubmit={onSubmit} className="rounded-xl border p-4 md:p-6 space-y-4 bg-card">
            {/* honeypot */}
            <input
              aria-hidden="true"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              name="company"
              value={hp}
              onChange={(e) => setHp(e.target.value)}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <Input id="name" name="name" placeholder="Your name" required />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <Input id="email" name="email" type="email" placeholder="you@example.com" required />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <Textarea
                id="message"
                name="message"
                placeholder="Tell us what you need help with..."
                rows={5}
                required
              />
            </div>
            <div className="flex items-center gap-3">
              <Button
                type="submit"
                className={cn("min-w-32", status === "loading" && "opacity-80")}
                disabled={status === "loading"}
              >
                {status === "loading" ? "Sending..." : "Send message"}
              </Button>
              {status !== "idle" && (
                <p
                  role={status === "error" ? "alert" : undefined}
                  className={cn(
                    "text-sm",
                    status === "success" ? "text-foreground" : "",
                    status === "error" ? "text-destructive-foreground" : "text-muted-foreground",
                  )}
                >
                  {message}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
