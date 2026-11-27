import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Zap } from 'lucide-react'

const links = [
  { label: 'Features', to: '/#features' },
  { label: 'Precios', to: '/#precios' },
  { label: 'Empresa', to: '/empresa' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-surface/80 backdrop-blur">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <Link
          to="/"
          className="flex items-center gap-2 font-display text-xl font-bold tracking-tight transition-all duration-200 hover:text-primary"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
            <Zap className="h-5 w-5" aria-hidden="true" />
          </span>
          Evora
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-sm font-medium text-ink transition-all duration-200 hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/prueba"
            className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-primary-hover"
          >
            Empezar prueba
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-ink transition-all duration-200 hover:bg-bg md:hidden"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200/70 bg-surface px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-ink transition-all duration-200 hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/prueba"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-primary px-4 py-2.5 text-center text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-primary-hover"
            >
              Empezar prueba
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
