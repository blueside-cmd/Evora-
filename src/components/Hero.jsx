import { useState } from 'react'
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1711921127505-f4a8727329a5?auto=format&fit=crop&q=80&w=1600'

const stats = [
  { value: '620 km', label: 'Autonomía WLTP' },
  { value: '18 min', label: 'Carga 10–80 %' },
  { value: '350 kW', label: 'Potencia máx.' },
]

export default function Hero() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Introduce un correo electrónico válido.')
      return
    }
    setError('')
    setSent(true)
  }

  return (
    <section id="prueba" className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl text-center">
        <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-slate-200 bg-surface px-4 py-1.5 text-xs font-medium text-muted shadow-sm">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          Nuevo · Gama Evora 2026 ya disponible
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl animate-fade-up font-display text-4xl font-bold leading-tight tracking-tight text-ink delay-150 md:text-6xl">
          Conduce el futuro, hoy.
        </h1>

        <p className="mx-auto mt-4 max-w-2xl animate-fade-up text-base leading-relaxed text-ink delay-300 md:text-lg">
          Vehículos 100% eléctricos con hasta 620 km de autonomía, carga ultrarrápida
          y financiación a tu medida. Reserva tu prueba de conducción gratuita.
        </p>

        {sent ? (
          <p
            role="status"
            className="mx-auto mt-8 flex max-w-md animate-fade-up items-center justify-center gap-2 rounded-xl border border-primary/30 bg-surface px-4 py-3 text-sm font-medium text-primary shadow-sm"
          >
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            ¡Reserva recibida! Te contactaremos en menos de 24 h.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-8 flex max-w-md animate-fade-up flex-col gap-3 delay-300 sm:flex-row"
          >
            <label htmlFor="email" className="sr-only">
              Correo electrónico
            </label>
            <div className="relative flex-1">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="tu@correo.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-describedby={error ? 'email-error' : undefined}
                className="w-full rounded-xl border border-slate-200 bg-surface py-3 pl-10 pr-4 text-sm text-ink shadow-sm transition-all duration-200 placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-primary-hover"
            >
              Empezar prueba
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        )}

        {error && !sent && (
          <p id="email-error" role="alert" className="mt-3 text-sm font-medium text-red-600">
            {error}
          </p>
        )}

        <div className="relative mx-auto mt-12 max-w-5xl animate-fade-up delay-300">
          <img
            src={HERO_IMAGE}
            alt="Coche blanco eléctrico circulando por una carretera con curvas"
            width="1600"
            height="900"
            loading="eager"
            className="aspect-[16/9] w-full rounded-xl bg-surface object-cover shadow-sm"
          />
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200/70 bg-surface/90 px-4 py-3 text-left shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="font-display text-lg font-bold text-ink">{stat.value}</p>
                <p className="text-xs text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
