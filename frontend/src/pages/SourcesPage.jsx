import { ArrowRight, BookOpen, FileText, Sprout } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionHeader from '../components/common/SectionHeader'
import { demoSources } from '../data/demoData'

const sourceCategories = ['All', 'Central Policy', 'Insurance & Risk', 'Water & Irrigation', 'Farmer Tips']

function SourcesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredSources = demoSources.filter(
    (source) => selectedCategory === 'All' || source.category === selectedCategory,
  )

  return (
    <div className="space-y-6">
      <SectionHeader
        badge="Sources & Platform Overview"
        title="Sources Explorer & About"
        subtitle="Explore sample agriculture policy documents, farmer tips, and platform mission details. Live document indexing will connect in a later milestone."
        action={
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F4022]"
          >
            <span>Open Dashboard</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      {/* Platform Overview Card */}
      <section className="rounded-2xl border border-[#DCE5D7] bg-[#F1F6EF] p-5 shadow-2xs">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white">
            <Sprout className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-bold text-text">About Agriculture Policy Intelligence</h2>
            <p className="mt-1 text-sm leading-relaxed text-text/75">
              Built to make agricultural schemes, policy conflict checks, and farming advisories
              simple and accessible. Browse the sample source documents below or jump to the{' '}
              <Link to="/schemes" className="font-semibold text-primary hover:underline">
                Scheme Explorer
              </Link>{' '}
              and{' '}
              <Link to="/conflicts" className="font-semibold text-primary hover:underline">
                Conflict Detector
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {sourceCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={[
              'rounded-full px-3.5 py-1.5 text-xs font-semibold transition',
              selectedCategory === category
                ? 'bg-primary text-white'
                : 'border border-[#DDE4DA] bg-surface text-text/75 hover:border-secondary hover:text-primary',
            ].join(' ')}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Sample Source Cards */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredSources.map((source) => (
          <article
            key={source.id}
            className="flex flex-col justify-between rounded-2xl border border-[#E5EAE1] bg-surface p-5 shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF3E7] px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                  <FileText className="h-3 w-3" />
                  {source.category}
                </span>
                <span className="text-[11px] font-medium text-text/55">{source.format}</span>
              </div>

              <h3 className="mt-3 text-base font-bold text-text">{source.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-text/70">{source.summary}</p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#EEF2EC] pt-3 text-xs">
              <span className="inline-flex items-center gap-1 font-medium text-text/60">
                <BookOpen className="h-3.5 w-3.5 text-primary" />
                {source.status}
              </span>
              <Link to="/ask-ai" className="font-semibold text-primary hover:underline">
                Query via AI →
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}

export default SourcesPage
