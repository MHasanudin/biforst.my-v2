'use client'

import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/reefer-containers-at-port-with-cooling-units.jpg"
          alt="Reefer containers at a Malaysian port with active cooling systems"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-background/50" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-24 md:py-32">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border/50 bg-card/70 p-8 backdrop-blur-md shadow-sm">
          <span className="mb-3 inline-block rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            GDP-Compliant Cold Chain Solutions
          </span>
          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Smart Reefer Container Rental & Cold Chain Logistics
          </h1>
          <p className="mt-4 text-pretty text-base text-muted-foreground md:text-lg">
            Biforst delivers reliable refrigerated container rentals and end-to-end cold chain
            logistics across Malaysia — ensuring temperature integrity from port to warehouse to
            last-mile.
          </p>
          <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row">
            <Button className="bg-accent text-accent-foreground hover:opacity-90">
              Contact Sales
            </Button>
            <Button variant="outline" className="border-border hover:bg-muted bg-transparent">
              View Specifications
            </Button>
          </div>
          <ul className="mt-6 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
            <li className="animate-in fade-in slide-in-from-bottom-2">24/7 Monitoring & Support</li>
            <li className="animate-in fade-in slide-in-from-bottom-2 [animation-delay:80ms]">
              Nationwide Coverage
            </li>
            <li className="animate-in fade-in slide-in-from-bottom-2 [animation-delay:160ms]">
              Energy-Efficient Units
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
