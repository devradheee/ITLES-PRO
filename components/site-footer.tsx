import Link from "next/link"

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t">
      <div className="mx-auto max-w-screen-xl px-4 md:px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="inline-block h-6 w-6 rounded-md bg-primary" aria-hidden="true" />
              <span className="font-semibold">IELTS Pro</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Modern, results-driven IELTS preparation built for busy learners.
            </p>
          </div>

          <div>
            <h3 className="font-medium">Explore</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium">Company</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium">Contact</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <span className="sr-only">Email:</span> hello@ieltspro.in
              </li>
              <li>
                <span className="sr-only">Phone:</span> +91 98765 43210
              </li>
              <li>
                <span className="sr-only">Address:</span> Sector 17, Chandigarh
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between border-t pt-6 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} IELTS Pro. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              Terms
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
