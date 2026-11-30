import { AlertTriangle, ArrowRight, Clock, ShieldAlert, Sprout, Star } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import conflictFieldImg from '../../assets/conflict-field.jpg'
import schemeFieldImg from '../../assets/scheme-field.jpg'
import { demoConflicts, demoSchemes, recentSearches } from '../../data/demoData'

const severityStyles = {
  High: 'bg-danger/10 text-danger border-danger/20',
  Moderate: 'bg-warning/10 text-warning border-warning/25',
  Low: 'bg-success/10 text-success border-success/20',
}

function MainInfoGrid() {
  const [schemeIndex, setSchemeIndex] = useState(0)
  const [conflictIndex, setConflictIndex] = useState(0)

  const featuredSchemes = demoSchemes.slice(0, 3)
  const featuredConflicts = demoConflicts.slice(0, 3)
  const activeScheme = featuredSchemes[schemeIndex]
  const activeConflict = featuredConflicts[conflictIndex]

  return (
    <section className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
      {/* Left Card — Popular Schemes */}
      <article className="flex flex-col justify-between rounded-2xl border border-[#E5EAE1] bg-surface p-5 shadow-xs">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sprout className="h-5 w-5 text-primary" />
              <h2 className="text-base font-bold text-text">Popular Schemes</h2>
            </div>
            <Link
              to="/schemes"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <img
              src={schemeFieldImg}
              alt="Green agricultural crop rows"
              className="h-32 w-full shrink-0 rounded-xl object-cover sm:h-28 sm:w-32"
            />

            <div className="min-w-0 flex-1">
              <span className="inline-block rounded-full bg-[#EAF3E7] px-2.5 py-0.5 text-[10px] font-semibold text-primary">
                Demo Data • {activeScheme.category}
              </span>
              <h3 className="mt-1.5 text-[15px] font-bold leading-snug text-text">
                {activeScheme.title}
              </h3>
              <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-text/70">
                {activeScheme.shortDescription}
              </p>

              <Link
                to="/schemes"
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0F4022]"
              >
                <span>Know More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5 pt-2">
          {featuredSchemes.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSchemeIndex(idx)}
              aria-label={`Show demo scheme ${idx + 1}: ${item.title}`}
              className={[
                'h-2 rounded-full transition-all',
                idx === schemeIndex ? 'w-4 bg-primary' : 'w-2 bg-secondary/40 hover:bg-secondary',
              ].join(' ')}
            />
          ))}
        </div>
      </article>

      {/* Middle Card — Latest Conflicts */}
      <article className="flex flex-col justify-between rounded-2xl border border-[#E5EAE1] bg-surface p-5 shadow-xs">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-primary" />
              <h2 className="text-base font-bold text-text">Latest Conflicts</h2>
            </div>
            <Link
              to="/conflicts"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-32">
              <img
                src={conflictFieldImg}
                alt="Agricultural canal and irrigated farmland"
                className="h-full w-full object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center bg-black/15"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm">
                  <AlertTriangle className="h-5 w-5 text-danger" />
                </span>
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={[
                    'inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold',
                    severityStyles[activeConflict.severity] || severityStyles.Moderate,
                  ].join(' ')}
                >
                  {activeConflict.severity} Severity
                </span>
                <span className="text-[10px] font-medium text-text/55">Illustrative</span>
              </div>

              <h3 className="mt-1.5 text-[15px] font-bold leading-snug text-text">
                {activeConflict.title}
              </h3>
              <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-text/70">
                {activeConflict.shortDescription}
              </p>

              <Link
                to="/conflicts"
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0F4022]"
              >
                <span>Read More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5 pt-2">
          {featuredConflicts.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setConflictIndex(idx)}
              aria-label={`Show illustrative conflict ${idx + 1}: ${item.title}`}
              className={[
                'h-2 rounded-full transition-all',
                idx === conflictIndex ? 'w-4 bg-primary' : 'w-2 bg-secondary/40 hover:bg-secondary',
              ].join(' ')}
            />
          ))}
        </div>
      </article>

      {/* Right Card — Recent Searches */}
      <article className="flex flex-col rounded-2xl border border-[#E5EAE1] bg-surface p-5 shadow-xs">
        <div className="mb-3.5 flex items-center gap-2">
          <Star className="h-5 w-5 fill-[#F59E0B] text-[#F59E0B]" />
          <h2 className="text-base font-bold text-text">Recent Searches</h2>
        </div>

        <ul className="divide-y divide-[#EEF2EC]">
          {recentSearches.map((term) => (
            <li key={term}>
              <Link
                to={`/ask-ai?q=${encodeURIComponent(term)}`}
                className="group flex items-center gap-3 py-3 text-sm font-medium text-text/80 transition hover:text-primary"
              >
                <Clock className="h-4 w-4 shrink-0 text-text/45 transition group-hover:text-primary" />
                <span className="truncate">{term}</span>
              </Link>
            </li>
          ))}
        </ul>
      </article>
    </section>
  )
}

export default MainInfoGrid
