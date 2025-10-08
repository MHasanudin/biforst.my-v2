import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

export function Specs() {
  return (
    <section id="specs" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight">Reefer Container Specifications</h2>
        <p className="mt-2 text-muted-foreground">
          Standard 20ft and 40ft containers with precise temperature control for chilled and frozen
          cargo.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>20ft Reefer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <span className="text-muted-foreground">Temperature Range</span>
              <span className="font-medium">-25°C to +25°C</span>
              <span className="text-muted-foreground">Internal Dimensions</span>
              <span className="font-medium">5.4m x 2.3m x 2.3m</span>
              <span className="text-muted-foreground">Power</span>
              <span className="font-medium">380–460V, 3-Phase</span>
              <span className="text-muted-foreground">Insulation</span>
              <span className="font-medium">Polyurethane, High R-Value</span>
              <span className="text-muted-foreground">Floor</span>
              <span className="font-medium">T-Bar for airflow</span>
              <span className="text-muted-foreground">Monitoring</span>
              <span className="font-medium">Digital, Data Logging</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>40ft High Cube Reefer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <span className="text-muted-foreground">Temperature Range</span>
              <span className="font-medium">-25°C to +25°C</span>
              <span className="text-muted-foreground">Internal Dimensions</span>
              <span className="font-medium">11.5m x 2.3m x 2.6m</span>
              <span className="text-muted-foreground">Power</span>
              <span className="font-medium">380–460V, 3-Phase</span>
              <span className="text-muted-foreground">Insulation</span>
              <span className="font-medium">Polyurethane, High R-Value</span>
              <span className="text-muted-foreground">Floor</span>
              <span className="font-medium">T-Bar for airflow</span>
              <span className="text-muted-foreground">Monitoring</span>
              <span className="font-medium">Digital, Data Logging</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Separator className="my-8" />

      <div className="rounded-xl border border-border bg-muted/50 p-4 text-sm text-muted-foreground">
        Note: Specifications may vary by unit and manufacturer. Please contact our team for exact
        model details and certifications.
      </div>
    </section>
  )
}
