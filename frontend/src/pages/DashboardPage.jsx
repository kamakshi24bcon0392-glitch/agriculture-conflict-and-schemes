
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  FileText,
  BadgeCheck,
  AlertTriangle,
  Activity,
  BookCheck,
} from 'lucide-react'

import SectionHeader from '../components/common/SectionHeader'
import DashboardCharts from '../components/dashboard/DashboardCharts'
import { fetchAnalysis } from '../services/api'
import { recentUpdates } from '../data/demoData'

const cardIconMap = {
  'total-schemes': FileText,
  'verified-sources': BadgeCheck,
  'detected-conflicts': AlertTriangle,
  'active-advisories': Activity,
}

const cardToneMap = {
  primary: 'bg-[#EAF3E7] text-primary',
  success: 'bg-[#E7F5EC] text-[#15803D]',
  warning: 'bg-[#FDF0E1] text-[#B45309]',
  secondary: 'bg-[#E7F1FC] text-[#1D4ED8]',
}

const severityPillMap = {
  High: 'bg-red-100 text-red-700',
  Moderate: 'bg-amber-100 text-amber-700',
  Low: 'bg-green-100 text-green-700',
}

function DashboardPage() {
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetchAnalysis()
      .then((data) => {
        setAnalysis(data)
        setError(false)
      })
      .catch((err) => {
        console.error('Dashboard API error:', err)
        setError(true)
      })
      .finally(() => setLoading(false))
  }, [])

  const dashboardCards = [
    {
      id: 'total-schemes',
      label: 'Documents Analyzed',
      value: analysis?.total_documents ?? '—',
      note: 'Documents collected and processed',
      tone: 'primary',
    },
    {
      id: 'verified-sources',
      label: 'Claims Extracted',
      value: analysis?.total_claims ?? '—',
      note: 'Claims extracted from source documents',
      tone: 'success',
    },
    {
      id: 'detected-conflicts',
      label: 'Potential Conflicts',
      value: analysis?.total_potential_conflicts ?? '—',
      note: 'Conflicts identified for verification',
      tone: 'warning',
    },
    {
      id: 'active-advisories',
      label: 'Backend Status',
      value: loading ? '...' : error ? 'Offline' : 'Live',
      note: error
        ? 'Unable to connect to backend'
        : 'Connected to live API',
      tone: 'secondary',
    },
  ]

  return (
    <div className="space-y-6">
      <SectionHeader
        badge="Live Agriculture Policy Intelligence"
        title="Intelligence Dashboard"
        subtitle="Live analysis of collected agricultural policy documents, extracted claims, and potential conflicts."
        action={
          <Link
            to="/ask-ai"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F4022]"
          >
            <span>Ask Policy AI</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardCards.map((card) => {
          const Icon = cardIconMap[card.id] || BookCheck

          return (
            <article
              key={card.id}
              className="flex h-full flex-col justify-between rounded-2xl border border-[#E5EAE1] bg-surface p-5 shadow-xs"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold leading-snug text-text/65">
                    {card.label}
                  </p>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-text">
                    {card.value}
                  </p>
                </div>

                <span
                  className={[
                    'flex h-11 w-11 shrink-0 items-center justify-center rounded-full',
                    cardToneMap[card.tone] || cardToneMap.primary,
                  ].join(' ')}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </div>

              <p className="mt-2 text-xs text-text/60">{card.note}</p>
            </article>
          )
        })}
      </section>

      <p className="text-xs text-text/50">
        {loading
          ? 'Loading live backend data...'
          : error
            ? 'Live backend data could not be loaded. Check that the backend server is running.'
            : 'Dashboard statistics are retrieved from the live backend API.'}
      </p>

      <DashboardCharts />

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <article className="flex h-full flex-col rounded-2xl border border-[#E5EAE1] bg-surface p-5 shadow-xs">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-text">
              Recent Updates (Demo)
            </h2>

            <Link
              to="/sources"
              className="shrink-0 text-xs font-semibold text-primary hover:underline"
            >
              Explore Sources →
            </Link>
          </div>

          <ul className="divide-y divide-[#EEF2EC]">
            {recentUpdates.map((item) => (
              <li
                key={item.id}
                className="flex items-start justify-between gap-3 py-3 sm:items-center"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-snug text-text">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-text/60">
                    {item.type} • {item.date}
                  </p>
                </div>

                <span
                  className={[
                    'shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                    severityPillMap[item.severity] || severityPillMap.Low,
                  ].join(' ')}
                >
                  {item.severity}
                </span>
              </li>
            ))}
          </ul>
        </article>

        <article className="flex h-full flex-col justify-center rounded-2xl border border-[#E5EAE1] bg-surface p-5 shadow-xs">
          <h2 className="text-base font-bold text-text">
            Conflict Detection
          </h2>

          <p className="mt-2 text-sm text-text/65">
            The backend has identified{' '}
            {analysis?.total_potential_conflicts ?? 0} potential conflicts
            across the collected documents.
          </p>

          <Link
            to="/conflicts"
            className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F4022]"
          >
            Review Conflicts
            <ArrowRight className="h-4 w-4" />
          </Link>
        </article>
      </section>
    </div>
  )
}

export default DashboardPage
