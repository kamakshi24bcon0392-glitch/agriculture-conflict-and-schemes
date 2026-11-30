import { Sprout } from 'lucide-react'

function PagePlaceholder({ title, description, routePath }) {
  return (
    <section className="rounded-xl border border-secondary/30 bg-surface p-8 shadow-sm">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
        <Sprout className="h-3.5 w-3.5" />
        <span>Route: {routePath}</span>
      </div>

      <h1 className="text-3xl font-bold tracking-tight text-primary">{title}</h1>
      <p className="mt-3 max-w-2xl text-base text-text/80">{description}</p>
    </section>
  )
}

export default PagePlaceholder
