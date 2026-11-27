import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarCheck, CheckCircle2, ChevronDown, Clock, MapPin, ShieldCheck } from 'lucide-react'

const modelos = ['Urban SE', 'Touring', 'Performance']
const sedes = [
  'Madrid · Calle de Alcalá 45',
  'Barcelona · Av. Diagonal 312',
  'Valencia · Av. del Puerto 88',
]

const initialForm = {
  nombre: '',
  email: '',
  telefono: '',
  modelo: 'Touring',
  sede: sedes[0],
  fecha: '',
  privacidad: false,
}

const inputClass = (hasError) =>
  `w-full rounded-xl border bg-surface px-4 py-3 text-sm text-ink shadow-sm transition-all duration-200 placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 ${
    hasError ? 'border-red-500' : 'border-slate-200'
  }`

const beneficios = [
  { icon: Clock, text: '45 minutos de prueba con ruta urbana y extraurbana.' },
  { icon: MapPin, text: 'Entrega del vehículo en tu concesionaria más cercana.' },
  { icon: ShieldCheck, text: 'Sin compromiso de compra y con seguro incluido.' },
]

export default function Prueba() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => {
    const value = field === 'privacidad' ? event.target.checked : event.target.value
    setForm((current) => ({ ...current, [field]: value }))
  }

  const validate = () => {
    const next = {}
    if (form.nombre.trim().length < 2) next.nombre = 'Indícanos tu nombre.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Introduce un correo electrónico válido.'
    if (form.telefono && !/^[+\d][\d\s-]{8,14}$/.test(form.telefono)) next.telefono = 'Introduce un teléfono válido.'
    if (!form.fecha) next.fecha = 'Elige una fecha para la prueba.'
    if (!form.privacidad) next.privacidad = 'Debes aceptar la política de privacidad.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (validate()) setSent(true)
  }

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-surface px-4 py-1.5 text-xs font-medium text-muted shadow-sm">
            <CalendarCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Reserva gratuita · Sin compromiso
          </span>
          <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
            Reserva tu prueba de conducción
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base text-ink">
            Cuéntanos cuándo y dónde quieres probar el modelo que más te interesa y
            te confirmaremos la cita en menos de 24 h.
          </p>
        </div>

        {sent ? (
          <div className="mt-10 rounded-xl border border-primary/30 bg-surface p-8 text-center shadow-sm">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-ink">
              ¡Cita reservada, {form.nombre.split(' ')[0]}!
            </h2>
            <p className="mt-2 text-sm text-ink">
              Te esperamos el <strong className="text-ink">{form.fecha}</strong> en{' '}
              <strong className="text-ink">{form.sede}</strong> para probar el{' '}
              <strong className="text-ink">{form.modelo}</strong>. Hemos enviado la
              confirmación a <strong className="text-ink">{form.email}</strong>.
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-primary-hover"
            >
              Volver al inicio
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-10 rounded-xl border border-slate-200/70 bg-surface p-6 shadow-sm md:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="nombre" className="mb-1.5 block text-sm font-medium text-ink">
                  Nombre completo
                </label>
                <input
                  id="nombre"
                  type="text"
                  autoComplete="name"
                  placeholder="Ana García"
                  value={form.nombre}
                  onChange={update('nombre')}
                  aria-invalid={Boolean(errors.nombre)}
                  className={inputClass(errors.nombre)}
                />
                {errors.nombre && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.nombre}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="ana@ejemplo.com"
                  value={form.email}
                  onChange={update('email')}
                  aria-invalid={Boolean(errors.email)}
                  className={inputClass(errors.email)}
                />
                {errors.email && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="telefono" className="mb-1.5 block text-sm font-medium text-ink">
                  Teléfono <span className="text-muted">(opcional)</span>
                </label>
                <input
                  id="telefono"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+34 600 123 456"
                  value={form.telefono}
                  onChange={update('telefono')}
                  aria-invalid={Boolean(errors.telefono)}
                  className={inputClass(errors.telefono)}
                />
                {errors.telefono && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.telefono}</p>}
              </div>

              <div>
                <label htmlFor="modelo" className="mb-1.5 block text-sm font-medium text-ink">
                  Modelo a probar
                </label>
                <div className="relative">
                  <select
                    id="modelo"
                    value={form.modelo}
                    onChange={update('modelo')}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-surface px-4 py-3 text-sm text-ink shadow-sm transition-all duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    {modelos.map((modelo) => (
                      <option key={modelo} value={modelo}>
                        {modelo}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="sede" className="mb-1.5 block text-sm font-medium text-ink">
                  Concesionaria
                </label>
                <div className="relative">
                  <select
                    id="sede"
                    value={form.sede}
                    onChange={update('sede')}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-surface px-4 py-3 text-sm text-ink shadow-sm transition-all duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    {sedes.map((sede) => (
                      <option key={sede} value={sede}>
                        {sede}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="fecha" className="mb-1.5 block text-sm font-medium text-ink">
                  Fecha preferida
                </label>
                <input
                  id="fecha"
                  type="date"
                  value={form.fecha}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={update('fecha')}
                  aria-invalid={Boolean(errors.fecha)}
                  className={inputClass(errors.fecha)}
                />
                {errors.fecha && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.fecha}</p>}
              </div>
            </div>

            <div className="mt-5">
              <label className="flex items-start gap-3 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={form.privacidad}
                  onChange={update('privacidad')}
                  aria-invalid={Boolean(errors.privacidad)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-primary transition-all duration-200 focus:ring-primary"
                />
                <span>
                  Acepto la{' '}
                  <Link to="/empresa" className="font-medium text-primary hover:underline">
                    política de privacidad
                  </Link>{' '}
                  y el tratamiento de mis datos para gestionar la cita.
                </span>
              </label>
              {errors.privacidad && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.privacidad}</p>}
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-primary px-5 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-primary-hover"
            >
              Reservar prueba
            </button>
          </form>
        )}

        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {beneficios.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex items-start gap-3 rounded-xl border border-slate-200/70 bg-surface px-4 py-3 shadow-sm"
            >
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="text-xs leading-relaxed text-ink">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
