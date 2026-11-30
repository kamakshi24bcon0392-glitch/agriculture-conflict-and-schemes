import { Leaf, Search } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import heroFieldImg from '../../assets/hero-field.jpg'

function HeroBanner() {
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = searchTerm.trim()
    if (!trimmed) {
      navigate('/ask-ai')
      return
    }
    navigate(`/ask-ai?q=${encodeURIComponent(trimmed)}`)
  }

  return (
    <section className="relative min-h-[290px] overflow-hidden rounded-[22px] border border-[#DCE5D7] bg-[#EAF3E7] shadow-sm sm:min-h-[320px]">
      <img
        src={heroFieldImg}
        alt="Lush green agricultural crop field in India"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#EEF5EC] via-[#F2F7F0]/90 to-[#F2F7F0]/20 sm:via-[#F2F7F0]/86 sm:to-transparent"
      />

      <div className="relative z-10 flex h-full max-w-[630px] flex-col justify-center px-6 py-8 sm:px-9 sm:py-10">
        <div className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#D8EAD3] px-3.5 py-1 text-xs font-semibold text-primary">
          <Leaf className="h-3.5 w-3.5" />
          <span>Your Agriculture Guide</span>
        </div>

        <h1 className="text-2xl font-bold leading-tight tracking-tight text-[#142818] sm:text-[34px] lg:text-[38px]">
          Get accurate information on Agriculture, Schemes &amp; Conflicts
        </h1>

        <p className="mt-2.5 text-sm font-medium text-text/75 sm:text-base">
          Find answers to all your farming-related queries, instantly!
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text/50" />
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search here..."
              aria-label="Search agriculture schemes and conflicts"
              className="w-full rounded-full border border-[#DCE4D9] bg-surface py-3 pl-11 pr-4 text-sm text-text placeholder:text-text/45 shadow-xs transition focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <button
            type="submit"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0F4022]"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  )
}

export default HeroBanner
