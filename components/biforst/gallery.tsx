export function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-2xl font-semibold tracking-tight">In Operation</h2>
      <p className="mt-2 text-muted-foreground">
        Real deployments across ports, warehouses, and last-mile hubs.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {[
          'reefer%20container%20port%20night',
          'reefer%20container%20warehouse%20loading',
          'reefer%20container%20genset%20power',
          'cold%20chain%20logistics%20truck',
          'temperature%20monitoring%20panel',
          'reefer%20containers%20stacked%20port',
        ].map((query, i) => (
          <div
            key={i}
            className="group relative overflow-hidden rounded-xl border border-border bg-card"
          >
            <img
              src={`/.jpg?height=240&width=400&query=${query}`}
              alt="Cold chain operation imagery"
              className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
