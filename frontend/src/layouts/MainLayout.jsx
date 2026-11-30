import { NavLink, Outlet } from 'react-router-dom'
import { Leaf } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/ask-ai', label: 'Ask AI' },
  { to: '/schemes', label: 'Scheme Explorer' },
  { to: '/conflicts', label: 'Conflict Detector' },
  { to: '/sources', label: 'Sources Explorer' },
]

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text">
      <header className="border-b border-secondary/30 bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <NavLink to="/" className="flex items-center gap-2.5 text-primary">
            <Leaf className="h-6 w-6 shrink-0" />
            <span className="text-base font-semibold tracking-tight sm:text-lg">
              Agriculture Policy Intelligence
            </span>
          </NavLink>

          <nav aria-label="Primary Navigation" className="flex flex-wrap items-center gap-1.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  [
                    'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-text/80 hover:bg-secondary/20 hover:text-primary',
                  ].join(' ')
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <Outlet />
      </main>

      <footer className="border-t border-secondary/30 bg-surface py-4 text-center text-xs text-text/70">
        Agriculture Policy Intelligence &amp; Conflict Resolver
      </footer>
    </div>
  )
}

export default MainLayout
