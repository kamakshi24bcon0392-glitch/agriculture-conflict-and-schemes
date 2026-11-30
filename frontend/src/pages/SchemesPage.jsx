import { ArrowRight, Search, Sprout } from 'lucide-react'
import { useState } from 'react'
import schemeFieldImg from '../assets/scheme-field.jpg'
import SectionHeader from '../components/common/SectionHeader'
import { demoSchemes } from '../data/demoData'

const categories = ['All', 'Income Support', 'Crop Insurance', 'Soil Health', 'Farm Credit', 'Irrigation']

function SchemesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedScheme, setSelectedScheme] = useState(demoSchemes[0])

  const filteredSchemes = demoSchemes.filter((scheme) => {
    const matchesCategory =
      selectedCategory === 'All' || scheme.category === selectedCategory
    const matchesQuery =
      scheme.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scheme.shortDescription.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesQuery
  })

  return (
    <div className="space-y-6">
      <SectionHeader
        badge="Demo Scheme Catalog"
        title="Scheme Explorer"
        subtitle="Browse illustrative agricultural welfare and support scheme summaries. All entries shown here are demo data pending backend verification."
      />

      {/* Search & Category Filter */}
      <section className="rounded-2xl border border-[#E5EAE1] bg-surface p-4 shadow-xs">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text/45" />
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Filter demo schemes..."
              aria-label="Filter demo schemes"
              className="w-full rounded-full border border-[#DDE4DA] bg-[#FAFBF9] py-2 pl-10 pr-4 text-sm text-text focus:border-primary/50 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={[
                  'rounded-full px-3.5 py-1.5 text-xs font-semibold transition',
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-[#F0F5EE] text-text/75 hover:bg-[#E1ECE0] hover:text-primary',
                ].join(' ')}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Schemes Grid + Selected Detail Card */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
          {filteredSchemes.map((scheme) => (
            <article
              key={scheme.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E5EAE1] bg-surface p-4 shadow-xs transition hover:border-secondary"
            >
              <div>
                <img
                  src={schemeFieldImg}
                  alt={scheme.title}
                  className="mb-3.5 h-32 w-full rounded-xl object-cover"
                />
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF3E7] px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                  <Sprout className="h-3 w-3" />
                  {scheme.category} • {scheme.status}
                </span>
                <h2 className="mt-2 text-base font-bold text-text">{scheme.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-text/70">
                  {scheme.shortDescription}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedScheme(scheme)}
                className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0F4022]"
              >
                <span>Know More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </article>
          ))}

          {filteredSchemes.length === 0 && (
            <div className="col-span-full rounded-2xl border border-[#E5EAE1] bg-surface p-8 text-center text-sm text-text/70">
              No demo schemes matched your search filter.
            </div>
          )}
        </div>

        {/* Selected Scheme Preview Panel */}
        <aside className="h-fit rounded-2xl border border-[#DCE5D7] bg-surface p-5 shadow-xs">
          <span className="inline-block rounded-full bg-[#EAF3E7] px-3 py-0.5 text-xs font-semibold text-primary">
            Selected Scheme (Demo)
          </span>
          <h2 className="mt-2.5 text-lg font-bold text-text">{selectedScheme.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-text/75">
            {selectedScheme.shortDescription}
          </p>

          <dl className="mt-4 space-y-3 border-t border-[#EEF2EC] pt-4 text-xs">
            <div>
              <dt className="font-semibold text-text/60">Category</dt>
              <dd className="mt-0.5 font-medium text-text">{selectedScheme.category}</dd>
            </div>
            <div>
              <dt className="font-semibold text-text/60">Eligibility Overview</dt>
              <dd className="mt-0.5 leading-relaxed text-text">{selectedScheme.eligibility}</dd>
            </div>
            <div>
              <dt className="font-semibold text-text/60">Benefit Scope</dt>
              <dd className="mt-0.5 font-medium text-primary">{selectedScheme.benefitScope}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  )
}

export default SchemesPage
