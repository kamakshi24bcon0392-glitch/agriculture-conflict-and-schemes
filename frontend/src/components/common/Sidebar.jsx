import { Gift, Heart, HelpCircle, Home, Info, ShieldAlert, Sprout, X } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'

const navItems = [
  { label: 'Home', to: '/', icon: Home, matchPaths: ['/'] },
  { label: 'Schemes', to: '/schemes', icon: Gift, matchPaths: ['/schemes'] },
  { label: 'Conflicts', to: '/conflicts', icon: ShieldAlert, matchPaths: ['/conflicts'] },
  { label: 'FAQs', to: '/ask-ai', icon: HelpCircle, matchPaths: ['/ask-ai', '/faqs'] },
  { label: 'About', to: '/sources', icon: Info, matchPaths: ['/sources', '/about'] },
]

function Sidebar({ isOpen, onClose }) {
  const { pathname } = useLocation()

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Sidebar Navigation"
        className={[
          'fixed inset-y-0 left-0 z-50 flex w-[245px] flex-col justify-between border-r border-[#E6EAE2] bg-[#F7F9F5] px-4 py-6 transition-transform duration-200 lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        <div>
          <div className="relative flex flex-col items-center px-2 pb-7 pt-1 text-center">
            <button
              type="button"
              onClick={onClose}
              className="absolute right-0 top-0 rounded-lg p-1.5 text-text/60 hover:bg-[#E5EFE3] hover:text-primary lg:hidden"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" />
            </button>

            <NavLink to="/" onClick={onClose} className="flex flex-col items-center gap-1.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E5EFE3] text-primary shadow-xs">
                <Sprout className="h-7 w-7" />
              </div>
              <span className="mt-1 text-base font-bold leading-snug tracking-tight text-primary">
                Agriculture Policy Intelligence
              </span>
              <span className="text-[11px] font-medium tracking-wide text-text/65">
                Search • Know • Grow
              </span>
            </NavLink>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = item.matchPaths.includes(pathname)

              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  onClick={onClose}
                  className={[
                    'flex items-center gap-3.5 rounded-xl px-4 py-3 text-[15px] transition-colors',
                    isActive
                      ? 'bg-[#E5EFE3] font-semibold text-primary'
                      : 'font-medium text-text/75 hover:bg-[#EDF3EA] hover:text-primary',
                  ].join(' ')}
                >
                  <Icon
                    className={[
                      'h-[19px] w-[19px] shrink-0',
                      isActive ? 'text-primary' : 'text-text/65',
                    ].join(' ')}
                  />
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </nav>
        </div>

        <div className="border-t border-[#E6EAE2] pt-5 text-center">
          <div className="flex flex-col items-center gap-1.5 px-2">
            <Sprout className="h-6 w-6 text-primary" />
            <p className="text-xs font-semibold leading-snug text-text/80">
              Empowering
              <br />
              Indian Farmers
            </p>
            <Heart className="mt-0.5 h-3.5 w-3.5 fill-text/70 text-text/70" />
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
