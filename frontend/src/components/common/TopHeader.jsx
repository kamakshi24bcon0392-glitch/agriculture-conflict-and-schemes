import { Bell, Menu, Search, User } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'

const sampleAlerts = [
  {
    id: 'a1',
    text: 'Illustrative conflict review: Water Sharing Dispute (MP vs Rajasthan)',
    to: '/conflicts',
  },
  {
    id: 'a2',
    text: 'Demo scheme summary added: PM-KISAN Samman Nidhi Yojana',
    to: '/schemes',
  },
]

function TopHeader({ onOpenMenu }) {
  const [query, setQuery] = useState('')
  const [showAlerts, setShowAlerts] = useState(false)
  const navigate = useNavigate()

  const handleSearch = (event) => {
    event.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) {
      navigate('/ask-ai')
      return
    }
    navigate(`/ask-ai?q=${encodeURIComponent(trimmed)}`)
  }

  const handleLoginClick = () => {
    toast('Login / Sign Up will connect in the authentication milestone.', {
      icon: '🌱',
    })
  }

  return (
    <header className="sticky top-0 z-30 bg-[#F7F8F4]/95 px-4 pb-3 pt-4 backdrop-blur-xs sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-3 sm:gap-5">
        <div className="flex flex-1 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMenu}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DDE4DA] bg-surface text-text/80 shadow-xs hover:text-primary lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <form onSubmit={handleSearch} className="relative w-full max-w-[680px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text/50" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search anything... (e.g. PM-KISAN, farmer loan, crop insurance)"
              aria-label="Global policy and scheme search"
              className="w-full rounded-full border border-[#DDE4DA] bg-surface py-2.5 pl-11 pr-4 text-sm text-text placeholder:text-text/45 shadow-2xs transition focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
          </form>
        </div>

        <div className="relative flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setShowAlerts((prev) => !prev)}
            aria-label="View notifications"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8DF] bg-surface text-text/80 shadow-2xs transition hover:border-secondary hover:text-primary"
          >
            <Bell className="h-[19px] w-[19px]" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-danger ring-2 ring-surface" />
          </button>

          {showAlerts && (
            <div className="absolute right-0 top-12 z-40 w-80 rounded-2xl border border-[#E2E8DF] bg-surface p-3.5 shadow-lg">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                  Demo Alerts
                </span>
                <button
                  type="button"
                  onClick={() => setShowAlerts(false)}
                  className="text-xs text-text/55 hover:text-primary"
                >
                  Close
                </button>
              </div>
              <ul className="space-y-2">
                {sampleAlerts.map((alert) => (
                  <li key={alert.id}>
                    <Link
                      to={alert.to}
                      onClick={() => setShowAlerts(false)}
                      className="block rounded-xl bg-[#F7F9F5] p-2.5 text-xs text-text/80 transition hover:bg-[#EAF3E7] hover:text-primary"
                    >
                      {alert.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="button"
            onClick={handleLoginClick}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-[#0F4022] sm:px-5"
          >
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">Login / Sign Up</span>
            <span className="sm:hidden">Login</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default TopHeader
