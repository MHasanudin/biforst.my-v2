import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:justify-between">
        <div className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Biforst. All rights reserved.
        </div>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="#about" className="text-muted-foreground hover:text-foreground">
            About
          </Link>
          <Link href="#specs" className="text-muted-foreground hover:text-foreground">
            Specifications
          </Link>
          <Link href="#contact" className="text-muted-foreground hover:text-foreground">
            Contact
          </Link>
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com"
              aria-label="LinkedIn"
              className="text-muted-foreground hover:text-foreground"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" role="img" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M6.94 8.5H3.56V20h3.38V8.5zM5.25 3.5A1.97 1.97 0 0 0 3.25 5.5c0 1.1.88 2 2 2a2 2 0 1 0 0-4zM20.75 20v-6.3c0-3.37-1.8-4.94-4.2-4.94c-1.94 0-2.81 1.07-3.3 1.82v-1.56H9.87c.04 1.03 0 11.98 0 11.98h3.38v-6.7c0-.36.03-.72.13-.98c.28-.72.92-1.46 2-1.46c1.42 0 1.99 1.1 1.99 2.7V20h3.38z"
                />
              </svg>
            </a>
            <a
              href="https://www.facebook.com"
              aria-label="Facebook"
              className="text-muted-foreground hover:text-foreground"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" role="img" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M13 3h3a1 1 0 0 1 1 1v3h-3a1 1 0 0 0-1 1v3h4l-1 4h-3v6h-4v-6H7v-4h3V8a5 5 0 0 1 5-5"
                />
              </svg>
            </a>
          </div>
        </nav>
      </div>
    </footer>
  )
}
