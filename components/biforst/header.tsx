'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-card/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div aria-hidden className="h-6 w-6 rounded-md bg-primary" />
          <span className="text-lg font-semibold tracking-tight">Biforst</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <a href="#about" className="text-sm text-muted-foreground hover:text-foreground">
            About
          </a>
          <a href="#specs" className="text-sm text-muted-foreground hover:text-foreground">
            Specifications
          </a>
          <a href="#gallery" className="text-sm text-muted-foreground hover:text-foreground">
            Gallery
          </a>
          <a href="#why" className="text-sm text-muted-foreground hover:text-foreground">
            Why Biforst
          </a>
          <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground">
            Contact
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="bg-accent text-accent-foreground hover:opacity-90">
            <a href="#contact" aria-label="Get a Quote">
              Get a Quote
            </a>
          </Button>
        </div>
      </div>
    </header>
  )
}
