import { ArrowRight, BookOpen, Lightbulb, ShieldAlert, Tractor } from 'lucide-react'
import { Link } from 'react-router-dom'
import { quickAccessItems } from '../../data/demoData'

const iconMap = {
  schemes: Tractor,
  conflicts: ShieldAlert,
  faqs: BookOpen,
  tips: Lightbulb,
}

function QuickAccessSection() {
  return (
    <section className="mt-6">
      <div className="mb-3.5 flex items-center justify-between">
        <h2 className="text-lg font-bold tracking-tight text-text sm:text-xl">Quick Access</h2>
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition hover:underline sm:text-sm"
        >
          <span>View All</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {quickAccessItems.map((item) => {
          const Icon = iconMap[item.id] || Tractor

          return (
            <Link
              key={item.id}
              to={item.to}
              className={[
                'group flex h-full items-center justify-between gap-2.5 rounded-2xl border px-3.5 py-3.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md',
                item.cardBg,
              ].join(' ')}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={[
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105 xl:h-11 xl:w-11',
                    item.iconBg,
                  ].join(' ')}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0">
                  <h3 className="text-[13.5px] font-bold leading-snug text-text xl:text-sm">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-snug text-text/70">{item.description}</p>
                </div>
              </div>

              <span
                className={[
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-full shadow-2xs transition-transform duration-200 group-hover:translate-x-0.5',
                  item.arrowBg,
                ].join(' ')}
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export default QuickAccessSection
