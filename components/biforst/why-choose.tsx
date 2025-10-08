import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const FEATURES = [
  {
    title: 'Reliable Cooling System',
    desc: 'Precision temperature control with regular preventive maintenance.',
  },
  {
    title: 'Nationwide Coverage',
    desc: 'Strategic presence across major ports and logistics hubs in Malaysia.',
  },
  {
    title: 'Energy Efficient Units',
    desc: 'Modern compressors and insulation to reduce energy costs and emissions.',
  },
  {
    title: 'Fast Support',
    desc: '24/7 on-call technicians and rapid replacement if needed.',
  },
]

export function WhyChoose() {
  return (
    <section id="why" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-2xl font-semibold tracking-tight">Why Choose Biforst</h2>
      <p className="mt-2 text-muted-foreground">
        Trusted by manufacturers and distributors to keep products within spec.
      </p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {FEATURES.map((f, idx) => (
          <Card
            key={f.title}
            className="animate-in fade-in slide-in-from-bottom-2"
            style={{ animationDelay: `${idx * 80}ms` }}
          >
            <CardHeader>
              <CardTitle>{f.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">{f.desc}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
