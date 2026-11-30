import { Sprout } from 'lucide-react'

function SectionHeader({ badge, title, subtitle, action }) {
  return (
    <section className="rounded-2xl border border-[#DCE5D7] bg-surface p-6 shadow-xs">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          {badge && (
            <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#EAF3E7] px-3 py-1 text-xs font-semibold text-primary">
              <Sprout className="h-3.5 w-3.5" />
              <span>{badge}</span>
            </div>
          )}
          <h1 className="text-2xl font-bold tracking-tight text-text sm:text-3xl">{title}</h1>
          {subtitle && <p className="mt-1.5 max-w-2xl text-sm text-text/70">{subtitle}</p>}
        </div>

        {action && <div className="shrink-0">{action}</div>}
      </div>
    </section>
  )
}

export default SectionHeader
