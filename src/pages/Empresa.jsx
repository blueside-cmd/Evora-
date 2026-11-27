import { Link } from 'react-router-dom'
import { Handshake, Leaf, Recycle, Users } from 'lucide-react'

const cifras = [
  { value: '2016', label: 'Año de fundación' },
  { value: '12', label: 'Concesionarias en España' },
  { value: '8.400+', label: 'Vehículos entregados' },
  { value: '98 %', label: 'Clientes que nos recomiendan' },
]

const valores = [
  {
    icon: Leaf,
    title: 'Sostenibilidad real',
    description:
      'Flota 100% eléctrica y compensación de emisiones en todo el proceso de entrega y posventa.',
  },
  {
    icon: Users,
    title: 'Personas primero',
    description:
      'Acompañamiento cercano desde la primera prueba hasta el mantenimiento, sin letra pequeña.',
  },
  {
    icon: Handshake,
    title: 'Precio transparente',
    description:
      'Cuota cerrada y sin sorpresas: se lo explicamos todo antes de que firmes nada.',
  },
]

export default function Empresa() {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-surface px-4 py-1.5 text-xs font-medium text-muted shadow-sm">
            <Recycle className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Sobre Evora
          </span>
          <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
            Hacemos la movilidad eléctrica accesible para todos
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink md:text-lg">
            Evora nació en Madrid en 2016 con una idea sencilla: que cambiar a un coche
            eléctrico sea tan fácil como elegir modelo y reservar cita. Hoy somos la
            red de concesionarios eléctricos independiente más grande de España.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {cifras.map((cifra) => (
            <div
              key={cifra.label}
              className="rounded-xl border border-slate-200/70 bg-surface p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <p className="font-display text-2xl font-bold text-primary md:text-3xl">
                {cifra.value}
              </p>
              <p className="mt-1 text-xs text-muted md:text-sm">{cifra.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
            Nuestros valores
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {valores.map(({ icon: Icon, title, description }) => (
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

        <div className="mt-16 grid grid-cols-1 items-center gap-8 rounded-xl border border-slate-200/70 bg-surface p-8 shadow-sm md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
              ¿Por qué ahora?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              La red de carga rápida ya cubre el 96 % de los desplazamientos largos en
              España y los precios de los eléctricos se han acercado a los de
              combustión. En Evora te ayudamos a calcular el ahorro real según tu
              perfil de conducción y te instalamos un punto de carga en casa si lo
              necesitas.
            </p>
            <Link
              to="/prueba"
              className="mt-6 inline-flex rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-primary-hover"
            >
              Probar un Evora
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-primary/10 p-5">
              <p className="font-display text-xl font-bold text-primary">96 %</p>
              <p className="mt-1 text-xs text-muted">Corredores cubiertos por carga rápida</p>
            </div>
            <div className="rounded-xl bg-primary/10 p-5">
              <p className="font-display text-xl font-bold text-primary">45 min</p>
              <p className="mt-1 text-xs text-muted">Tiempo medio de una prueba de conducción</p>
            </div>
            <div className="rounded-xl bg-primary/10 p-5">
              <p className="font-display text-xl font-bold text-primary">0 €</p>
              <p className="mt-1 text-xs text-muted">Coste de la prueba y del estudio de ahorro</p>
            </div>
            <div className="rounded-xl bg-primary/10 p-5">
              <p className="font-display text-xl font-bold text-primary">24 h</p>
              <p className="mt-1 text-xs text-muted">Confirmación de tu cita por email</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
