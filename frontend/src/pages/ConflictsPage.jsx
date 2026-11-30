
import { AlertTriangle, Info, ShieldAlert } from 'lucide-react'
import { useEffect, useState } from 'react'
import conflictFieldImg from '../assets/conflict-field.jpg'
import SectionHeader from '../components/common/SectionHeader'
import { fetchConflicts } from '../services/api'

function ConflictsPage() {
  const [conflicts, setConflicts] = useState([])
  const [activeConflict, setActiveConflict] = useState(null)
  const [totalClaims, setTotalClaims] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchConflicts()
      .then((data) => {
        const records = data.conflicts || []

        setConflicts(records)
        setActiveConflict(records[0] || null)
        setTotalClaims(data.total_claims || 0)
      })
      .catch((err) => {
        console.error('Conflicts API error:', err)
        setError(err.message || 'Could not load conflicts.')
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-w-0 max-w-full space-y-6">
      <SectionHeader
        badge="Live Backend Results"
        title="Conflict Detector"
        subtitle="Potential conflicts identified by comparing claims extracted from collected sources."
      />

      <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-[#F6DFC3] bg-[#FDF6EB] px-4 py-3 text-xs text-[#92400E] sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p className="min-w-0 break-words [overflow-wrap:anywhere]">
          These are potential conflicts, not confirmed policy violations.
          Verify the applicable dates, beneficiary conditions and official
          scheme documents before drawing conclusions.
        </p>
      </div>

      {loading && (
        <p className="rounded-xl bg-surface p-5 text-sm">
          Loading live conflict records...
        </p>
      )}

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          Backend error: {error}
        </p>
      )}

      {!loading && !error && (
        <>
          <div className="min-w-0 rounded-2xl border border-[#E5EAE1] bg-surface p-5">
            <p className="text-sm text-text/65">Total extracted claims</p>
            <p className="mt-1 text-3xl font-bold text-text">
              {totalClaims}
            </p>
            <p className="mt-2 text-sm text-text/65">
              {conflicts.length} potential conflicts detected
            </p>
          </div>

          {conflicts.length === 0 ? (
            <p className="rounded-xl bg-surface p-5 text-sm">
              No potential conflicts were returned by the backend.
            </p>
          ) : (
            <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
              <div className="min-w-0 space-y-4">
                {conflicts.map((conflict) => (
                  <article
                    key={conflict.conflict_id}
                    className="flex min-w-0 flex-col gap-4 overflow-hidden rounded-2xl border border-[#E5EAE1] bg-surface p-4 shadow-xs sm:flex-row"
                  >
                    <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-xl sm:w-40">
                      <img
                        src={conflictFieldImg}
                        alt="Agriculture field"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90">
                        <AlertTriangle className="h-4 w-4 text-warning" />
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded-full border border-warning/25 bg-warning/10 px-2.5 py-0.5 text-[11px] font-semibold text-warning">
                        Potential Conflict
                      </span>

                      <h2 className="mt-2 break-words text-base font-bold text-text">
                        {conflict.scheme_name || 'Unknown scheme'}
                      </h2>

                      <p className="mt-1 break-words text-xs text-text/60">
                        {conflict.category} · {conflict.attribute}
                      </p>

                      <p className="mt-2 break-words text-xs leading-relaxed text-text/70">
                        {conflict.claim_one?.value} vs. {conflict.claim_two?.value}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] text-text/55">
                          {conflict.conflict_id}
                        </span>

                        <button
                          type="button"
                          onClick={() => setActiveConflict(conflict)}
                          className="rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#0F4022]"
                        >
                          View Evidence
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {activeConflict && (
                <aside className="h-fit min-w-0 overflow-hidden rounded-2xl border border-[#DCE5D7] bg-surface p-5 shadow-xs">
                  <div className="flex items-center gap-2 text-primary">
                    <ShieldAlert className="h-5 w-5 shrink-0" />
                    <span className="text-xs font-semibold uppercase tracking-wide">
                      Conflict Evidence
                    </span>
                  </div>

                  <h2 className="mt-3 break-words text-lg font-bold text-text">
                    {activeConflict.scheme_name}
                  </h2>

                  <p className="mt-1 break-words text-xs text-text/60">
                    {activeConflict.category} · {activeConflict.attribute}
                  </p>

                  <div className="mt-4 min-w-0 space-y-4">
                    {[activeConflict.claim_one, activeConflict.claim_two].map(
                      (claim, index) => (
                        <div
                          key={index}
                          className="min-w-0 overflow-hidden rounded-xl bg-[#F7F9F5] p-3"
                        >
                          <p className="break-words text-xs font-bold text-text">
                            Source {index + 1}: {claim?.source || 'Unknown'}
                          </p>

                          <p className="mt-2 break-words text-sm font-semibold text-text">
                            Value: {claim?.value ?? 'Not available'}
                          </p>

                          <p className="mt-2 whitespace-pre-wrap break-words text-xs leading-relaxed text-text/70 [overflow-wrap:anywhere]">
                            {claim?.evidence || 'No evidence provided.'}
                          </p>

                          {claim?.source_url && (
                            <a
                              href={claim.source_url}
                              target="_blank"
                              rel="noreferrer"
                              className="mt-3 inline-block max-w-full break-all text-xs font-semibold text-primary underline"
                            >
                              Open original source
                            </a>
                          )}
                        </div>
                      )
                    )}
                  </div>

                  <div className="mt-4 min-w-0 overflow-hidden rounded-xl border border-[#DCE5D7] p-3">
                    <p className="text-xs font-bold text-text">
                      System explanation
                    </p>
                    <p className="mt-2 break-words text-sm leading-relaxed text-text/75 [overflow-wrap:anywhere]">
                      {activeConflict.explanation ||
                        'Different values were detected. Further verification is required.'}
                    </p>
                  </div>

                  <p className="mt-3 text-xs text-text/55">
                    Status: {activeConflict.status}
                  </p>
                </aside>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default ConflictsPage
