import { Leaf } from 'lucide-react'
import footerFarmBanner from '../../assets/footer-farm-banner.svg'

function FooterBanner() {
  return (
    <footer className="mt-7">
      <div className="relative flex min-h-[76px] items-center overflow-hidden rounded-2xl border border-[#DCE6D7] bg-[#EDF3EA] px-6 py-4 shadow-2xs">
        <img
          src={footerFarmBanner}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover object-right opacity-90"
        />
        <div className="relative z-10 flex flex-wrap items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Leaf className="h-4 w-4" />
          </span>
          <p className="text-sm font-medium italic text-text/85 sm:text-base">
            Together for a Farmer-Friendly India
          </p>
          <span className="hidden h-px w-24 bg-secondary/70 md:inline-block" />
        </div>
      </div>
    </footer>
  )
}

export default FooterBanner
