import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Urban SE',
    price: '2.150 €/mes',
    tagline: 'Para moverte por la ciudad',
    specs: ['Batería 42 kWh', '390 km de autonomía', '0–100 km/h en 8,9 s'],
    featured: false,
  },
  {
    name: 'Touring',
    price: '2.890 €/mes',
    tagline: 'El más equilibrado',
    specs: ['Batería 78 kWh', '620 km de autonomía', '0–100 km/h en 5,6 s'],
    featured: true,
  },
  {
    name: 'Performance',
    price: '3.740 €/mes',
    tagline: 'Máxima potencia',
    specs: ['Batería 100 kWh', '540 km de autonomía', '0–100 km/h en 3,4 s'],
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section id="precios" className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
            Precios claros, sin sorpresas
          </h2>
          <p className="mt-3 text-base text-ink">
            Cuota mensual todo incluido: mantenimiento, seguro a todo riesgo y
            acceso a la red de carga Evora.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-xl border bg-surface p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${
                plan.featured ? 'border-transparent ring-2 ring-primary' : 'border-slate-200/70'
              }`}
            >
              <h3 className="font-display text-lg font-bold text-ink">{plan.name}</h3>
              <p className="mt-1 text-sm text-ink">{plan.tagline}</p>
              <p className="mt-4 font-display text-2xl font-bold text-ink">
                {plan.price}
                <span className="ml-1 text-sm font-medium text-muted">sin entrada</span>
              </p>
              <ul className="mt-5 flex flex-col gap-2.5">
                {plan.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2 text-sm text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {spec}
                  </li>
                ))}
              </ul>
              <Link
                to="/prueba"
                className={`mt-6 block rounded-xl px-4 py-2.5 text-center text-sm font-medium transition-all duration-200 ${
                  plan.featured
                    ? 'bg-primary text-white shadow-sm hover:bg-primary-hover'
                    : 'border border-slate-200 text-ink hover:border-primary hover:text-primary'
                }`}
              >
                Empezar prueba
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
