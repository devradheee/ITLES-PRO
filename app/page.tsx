import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { FeatureCards } from "@/components/feature-cards"
import { Testimonials } from "@/components/testimonials"
import { SiteFooter } from "@/components/site-footer"
import { ContactCTA } from "@/components/contact-cta"

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <section id="features" aria-labelledby="features-title" className="py-16 md:py-24">
        <div className="mx-auto max-w-screen-xl px-4 md:px-6">
          <h2 id="features-title" className="text-pretty text-3xl font-semibold tracking-tight sm:text-4xl">
            Everything you need to ace IELTS
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl">
            Master all four modules with structured lessons, mock tests, AI-powered insights, and personalized feedback.
          </p>
          <div className="mt-10">
            <FeatureCards />
          </div>
        </div>
      </section>
      <section id="testimonials" aria-labelledby="testimonials-title" className="py-16 md:py-24 bg-muted/50">
        <div className="mx-auto max-w-screen-xl px-4 md:px-6">
          <h2 id="testimonials-title" className="text-pretty text-3xl font-semibold tracking-tight sm:text-4xl">
            Results our students love
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl">
            Hear from learners who reached their target band with our structured program and practice-first approach.
          </p>
          <div className="mt-10">
            <Testimonials />
          </div>
        </div>
      </section>
      <ContactCTA />
      <SiteFooter />
    </main>
  )
}
