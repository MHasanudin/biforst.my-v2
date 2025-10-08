export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">What We Do</h2>
          <p className="mt-3 text-muted-foreground">
            Biforst specializes in refrigerated container rental and cold chain logistics for
            pharmaceuticals, F&B, and temperature-sensitive goods. We maintain strict temperature
            control across the journey, backed by 24/7 service and GDP-compliant processes.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-muted-foreground">Service Regions</dt>
              <dd className="font-medium">Peninsular Malaysia</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Availability</dt>
              <dd className="font-medium">24/7 Support</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Compliance</dt>
              <dd className="font-medium">GDP / HACCP</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Industries</dt>
              <dd className="font-medium">Pharma, F&B, FMCG</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
