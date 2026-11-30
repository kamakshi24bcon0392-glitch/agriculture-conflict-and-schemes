import { ChevronDown, HelpCircle, Send, Sparkles } from 'lucide-react'
import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { useSearchParams } from 'react-router-dom'
import SectionHeader from '../components/common/SectionHeader'
import { demoFaqs, recentSearches } from '../data/demoData'

function buildDemoReply(question) {
  return `### Demo Query Preview\n\nYou asked: **"${question}"**\n\n- **Status:** Backend AI service is not connected yet.\n- **What happens next:** Once connected to the FastAPI RAG backend, this assistant will retrieve grounded scheme rules, eligibility notes, and conflict citations for your query.`
}

function AskAiAssistant({ urlQuery, onSelectQuery }) {
  const [question, setQuestion] = useState(urlQuery)
  const [openFaqId, setOpenFaqId] = useState(demoFaqs[0].id)

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = question.trim()
    if (!trimmed) return
    onSelectQuery(trimmed)
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        badge="Ask AI & Frequently Asked Questions"
        title="FAQs & Policy Assistant"
        subtitle="Preview agriculture policy Q&A and browse common questions. Live AI responses will activate once backend endpoints are integrated."
      />

      {/* Ask AI Preview Box */}
      <section className="rounded-2xl border border-[#E5EAE1] bg-surface p-5 shadow-xs">
        <div className="mb-3 flex items-center gap-2 text-primary">
          <Sparkles className="h-5 w-5" />
          <h2 className="text-base font-bold text-text">Ask a Policy Question (Demo Preview)</h2>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask about PM-KISAN, crop insurance, or state water conflicts..."
            aria-label="Ask an agriculture policy question"
            className="flex-1 rounded-full border border-[#DDE4DA] bg-[#FAFBF9] px-4 py-2.5 text-sm text-text focus:border-primary/50 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F4022]"
          >
            <Send className="h-4 w-4" />
            <span>Preview Answer</span>
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-text/55">Try sample:</span>
          {recentSearches.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => {
                setQuestion(chip)
                onSelectQuery(chip)
              }}
              className="rounded-full bg-[#F0F5EE] px-3 py-1 text-xs font-medium text-primary transition hover:bg-[#E1ECE0]"
            >
              {chip}
            </button>
          ))}
        </div>

        {urlQuery && (
          <div className="mt-5 rounded-2xl border border-[#DCE5D7] bg-[#F7F9F5] p-4 text-sm leading-relaxed text-text">
            <ReactMarkdown>{buildDemoReply(urlQuery)}</ReactMarkdown>
          </div>
        )}
      </section>

      {/* FAQs Section */}
      <section className="rounded-2xl border border-[#E5EAE1] bg-surface p-5 shadow-xs">
        <div className="mb-4 flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-primary" />
          <h2 className="text-base font-bold text-text">Frequently Asked Questions</h2>
        </div>

        <div className="divide-y divide-[#EEF2EC]">
          {demoFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id
            return (
              <div key={faq.id} className="py-3">
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  className="flex w-full items-center justify-between gap-3 text-left text-sm font-semibold text-text hover:text-primary"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={[
                      'h-4 w-4 shrink-0 transition-transform',
                      isOpen ? 'rotate-180 text-primary' : 'text-text/50',
                    ].join(' ')}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2 text-xs leading-relaxed text-text/75 sm:text-sm">
                    {faq.answer}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

function AskAiPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const urlQuery = searchParams.get('q') || ''

  return (
    <AskAiAssistant
      key={urlQuery}
      urlQuery={urlQuery}
      onSelectQuery={(nextQuery) => setSearchParams({ q: nextQuery })}
    />
  )
}

export default AskAiPage
