import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calculator, FileText, TrendingUp, Users, ShieldCheck, PieChart } from "lucide-react"

const services = [
  {
    title: "Contabilidad General",
    description: "Registro de transacciones financieras.",
    icon: Calculator,
  },
  {
    title: "Declaración de Impuestos",
    description: "Cálculo y presentación de obligaciones fiscales.",
    icon: FileText,
  },
  {
    title: "Auditoría Interna",
    description: "Revisión de procesos y controles internos.",
    icon: ShieldCheck,
  },
  {
    title: "Gestión de Nómina",
    description: "Cálculo de sueldos y retenciones.",
    icon: Users,
  },
  {
    title: "Estados Financieros",
    description: "Preparación de balances y estados de resultados.",
    icon: TrendingUp,
  },
  {
    title: "Presupuestos",
    description: "Planificación y control de gastos.",
    icon: PieChart,
  },
]

export function Services() {
  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary mb-4">
            Funciones Contables
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Servicios esenciales para la gestión ordenada de su empresa.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="border border-border shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-background">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="text-xl text-primary">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-muted-foreground">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
