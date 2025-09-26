# IELTS Pro — React/Next.js Home Page

A modern, responsive home page for a fictional IELTS Institute built with Next.js (App Router) and Tailwind (shadcn UI).

## Features
- Clean, professional design
- Mobile-first responsive layout
- Sections: Navbar, Hero, Feature Cards, Testimonials, Footer
- Accessible, semantic HTML with alt text and focus on readability

## API
- `POST /api/contact` — Accepts `{ name: string, email: string, message: string }`. Returns `{ ok: true }` on success.
  - The homepage includes a Contact section that posts to this endpoint.
  - Replace the handler with an email service or database persistence as needed.

## Setup
1. Open this project in itles or clone to GitHub and open locally in a Next.js environment.
2. If in itles: click Preview to run. If deploying, use “Publish” (Vercel).
3. If running locally (outside itles), install deps and run the dev server as usual for a Next.js app.

## File Structure
- `app/page.tsx` — Composes all homepage sections.
- `components/*` — Reusable UI sections (Navbar, Hero, Features, Testimonials, Footer).

## Design Choices
- Typography uses project-default sans (Geist) with comfortable line-height for legibility.
- Color palette follows design tokens (background, foreground, primary, accent, muted) to ensure consistent theming and good contrast.
- Layout uses Flex/Grid with Tailwind spacing scale and `max-w-screen-xl` container for readable line lengths.
- Images use placeholder URLs; replace with real assets as needed.
