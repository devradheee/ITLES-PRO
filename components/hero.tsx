import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-screen-xl px-4 md:px-6 py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:gap-12 items-center">
          <div>
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Achieve Your Target IELTS Band with Confidence
            </h1>
            <p className="mt-4 text-muted-foreground leading-relaxed max-w-prose">
              Structured lessons, daily practice, and mock tests designed by certified instructors. Get AI-powered
              feedback and a personalized study plan to reach Band 7+.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <Button className="min-w-40">Start Free Assessment</Button>
              <Button variant="outline">View Courses</Button>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">No credit card required. Takes 3 minutes.</p>
          </div>
          <div className="relative">
            <img
              src="/ielts-classroom-training-session-banner.jpg"
              alt="Students preparing for IELTS with an instructor in a classroom"
              className="w-full rounded-xl border"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
