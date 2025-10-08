'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Menu } from 'lucide-react'

const navigation = [
  { name: 'About', href: '#about' },
  { name: 'Specifications', href: '#specs' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Why Biforst', href: '#why' },
  { name: 'Contact', href: '#contact' },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const handleNavClick = () => {
    setIsOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-card/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3" aria-label="Biforst Home">
          <Image
            src="/logo/biforst-logo.png"
            alt="Biforst Logo"
            width={32}
            height={32}
            className="w-8 h-8 object-contain"
            priority
          />
          <span className="text-xl font-bold tracking-tight">
            <span className="text-accent">Biforst</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-6 md:flex"
          role="navigation"
          aria-label="Main navigation"
        >
          {navigation.map(item => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground focus:text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm px-1 py-1"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            className="bg-accent text-accent-foreground hover:opacity-90 focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            <a href="#contact" aria-label="Get a Quote">
              Get a Quote
            </a>
          </Button>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open menu"
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80" id="mobile-menu">
              <div className="flex flex-col space-y-4 mt-8">
                <div className="flex items-center justify-between pb-4 border-b">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/logo/biforst-logo.png"
                      alt="Biforst Logo"
                      width={24}
                      height={24}
                      className="w-6 h-6 object-contain"
                    />
                    <span className="text-lg font-semibold">
                      <span className="text-accent">Biforst</span>
                    </span>
                  </div>
                </div>
                <nav
                  className="flex flex-col space-y-4"
                  role="navigation"
                  aria-label="Mobile navigation"
                >
                  {navigation.map(item => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={handleNavClick}
                      className="text-foreground hover:text-primary transition-colors py-2 px-3 rounded-md hover:bg-muted focus:bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      {item.name}
                    </a>
                  ))}
                </nav>
                <div className="pt-4 border-t">
                  <Button
                    asChild
                    className="w-full bg-accent text-accent-foreground hover:opacity-90"
                  >
                    <a href="#contact" onClick={handleNavClick} aria-label="Get a Quote">
                      Get a Quote
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
