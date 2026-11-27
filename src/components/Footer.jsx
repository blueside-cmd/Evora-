import { Link } from 'react-router-dom'
import { Facebook, Instagram, Youtube, Zap } from 'lucide-react'

const legalLinks = [
  { label: 'Aviso legal', href: '#' },
  { label: 'Política de privacidad', href: '#' },
  { label: 'Política de cookies', href: '#' },
]

const socialLinks = [
  { label: 'Instagram', href: '#', Icon: Instagram },
  { label: 'Facebook', href: '#', Icon: Facebook },
  { label: 'YouTube', href: '#', Icon: Youtube },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-surface px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-sm font-medium uppercase tracking-wide text-muted">Legal</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-ink transition-all duration-200 hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-medium uppercase tracking-wide text-muted">Síguenos</h2>
            <div className="mt-4 flex gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-muted transition-all duration-200 hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <Link
              to="/"
              className="flex w-fit items-center gap-2 font-display text-lg font-bold tracking-tight transition-all duration-200 hover:text-primary"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-white">
                <Zap className="h-4 w-4" aria-hidden="true" />
              </span>
              Evora
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-ink">
              Concesionario oficial de vehículos eléctricos. Pruebas de conducción en
              Madrid, Barcelona y Valencia.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Link to="/empresa" className="w-fit text-sm text-ink transition-all duration-200 hover:text-primary">
                Sobre Evora
              </Link>
              <Link to="/prueba" className="w-fit text-sm text-ink transition-all duration-200 hover:text-primary">
                Prueba de conducción
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200/70 pt-6">
          <p className="text-center text-xs text-muted">
            © 2026 Evora Mobility S.L. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
