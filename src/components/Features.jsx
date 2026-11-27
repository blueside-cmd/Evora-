import { BatteryCharging, Gauge, ShieldCheck } from 'lucide-react'

const features = [
  {
    icon: BatteryCharging,
    title: 'Carga ultrarrápida',
    description:
      'Del 10 % al 80 % en solo 18 minutos con nuestra red propia de cargadores de 350 kW en principales corredores.',
  },
  {
    icon: Gauge,
    title: 'Autonomía real',
    description:
      'Hasta 620 km WLTP con gestión térmica inteligente que preserva la batería incluso en trayectos largos.',
  },
  {
    icon: ShieldCheck,
    title: 'Garantía total',
    description:
      '8 años o 160.000 km de garantía en batería y tren motriz, con asistencia en carretera 24/7.',
  },
]

export default function Features() {
  return (
    <section id="features" className="bg-surface px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
            Todo lo que necesitas, nada que sobre
          </h2>
          <p className="mt-3 text-base text-ink">
            Tecnología eléctrica sin complicaciones: cargarás en casa, en la calle o
            en tus desplazamientos largos.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-xl border border-slate-200/70 bg-surface p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
