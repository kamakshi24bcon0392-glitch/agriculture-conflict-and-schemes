import { Sprout } from 'lucide-react'

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-2xl border border-[#E5EAE1] bg-surface p-8 text-center shadow-xs"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF3E7] text-primary">
        <Sprout className="h-5 w-5 animate-pulse" />
      </span>
      <p className="text-sm font-medium text-text/75">Loading page...</p>
    </div>
  )
}

export default RouteFallback
