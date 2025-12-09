export function Stats() {
  const stats = [
    { value: "250+", label: "Clientes Activos" },
    { value: "15+", label: "Años de Experiencia" },
    { value: "100%", label: "Cumplimiento Fiscal" },
    { value: "24/7", label: "Soporte" },
  ]

  return (
    <section className="py-16 bg-white border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <span className="text-4xl font-bold text-secondary mb-2">{stat.value}</span>
              <span className="text-sm text-primary font-medium uppercase tracking-wide">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
