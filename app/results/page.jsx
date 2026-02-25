'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { loadResults, clearSession } from '../../lib/storage'

const FILTERS = ['all', 'incorrect', 'flagged']

export default function ResultsPage() {
  const router = useRouter()
  const [results, setResults] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const r = loadResults()
    if (!r) { router.replace('/'); return }
    setResults(r)
  }, [router])

  if (!results) return null

  const { score, total, questions, flagged = [] } = results
  const pct = Math.round((score / total) * 100)

  const filtered = questions.filter(q => {
    if (filter === 'incorrect') return !q.correct
    if (filter === 'flagged') return flagged.includes(q.id)
    return true
  })

  function restart() {
    clearSession()
    router.push('/')
  }

  const gradeColor = pct >= 80 ? 'text-green-600' : pct >= 60 ? 'text-amber-600' : 'text-red-600'
  const gradeBg = pct >= 80 ? 'bg-green-50 border-green-200' : pct >= 60 ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200'

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Score card */}
        <div className="bg-white rounded-2xl shadow-md p-8 mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Test Complete!</h1>
          <p className="text-gray-500 mb-6">NSW Selective – Maths Practice Test</p>

          <div className={`inline-flex flex-col items-center border-2 rounded-2xl px-12 py-6 mb-6 ${gradeBg}`}>
            <span className={`text-6xl font-bold ${gradeColor}`}>{score}/{total}</span>
            <span className={`text-xl font-semibold mt-1 ${gradeColor}`}>{pct}%</span>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8 text-sm">
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-2xl font-bold text-green-700">{score}</p>
              <p className="text-green-600">Correct</p>
            </div>
            <div className="bg-red-50 rounded-xl p-4">
              <p className="text-2xl font-bold text-red-700">{total - score}</p>
              <p className="text-red-600">Incorrect</p>
            </div>
            <div className="bg-amber-50 rounded-xl p-4">
              <p className="text-2xl font-bold text-amber-700">{flagged.length}</p>
              <p className="text-amber-600">Flagged</p>
            </div>
          </div>

          <button
            onClick={restart}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-xl transition-colors"
          >
            Try Again
          </button>
        </div>

        {/* Review section */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-gray-900">Question Review</h2>
            <div className="flex gap-2">
              {FILTERS.map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors ${
                    filter === f
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {f === 'all' ? `All (${questions.length})` :
                   f === 'incorrect' ? `Wrong (${questions.filter(q=>!q.correct).length})` :
                   `Flagged (${flagged.length})`}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="text-center text-gray-400 py-10">No questions match this filter.</p>
          ) : (
            <div className="space-y-4">
              {filtered.map((q, i) => (
                <ReviewCard key={q.id} q={q} isFlagged={flagged.includes(q.id)} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ReviewCard({ q, isFlagged }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`border rounded-xl overflow-hidden ${q.correct ? 'border-green-200' : 'border-red-200'}`}>
      <button
        onClick={() => setOpen(o => !o)}
        className={`w-full text-left px-5 py-4 flex items-start gap-3 ${q.correct ? 'bg-green-50 hover:bg-green-100' : 'bg-red-50 hover:bg-red-100'} transition-colors`}
      >
        <span className={`mt-0.5 shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${q.correct ? 'bg-green-500' : 'bg-red-500'}`}>
          {q.correct ? '✓' : '✗'}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-gray-500">Q{q.id}</span>
            {q.topic && <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">{q.topic}</span>}
            {isFlagged && <span className="text-xs bg-amber-200 text-amber-700 px-2 py-0.5 rounded-full">Flagged</span>}
          </div>
          <p className="text-sm font-medium text-gray-800 line-clamp-2 whitespace-pre-line">{q.question}</p>
        </div>
        <span className="text-gray-400 shrink-0">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="px-5 py-4 bg-white border-t border-gray-100 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {Object.entries(q.options).map(([key, val]) => {
              const isCorrect = key === q.correctOption
              const isUser = key === q.userAnswer
              let cls = 'border border-gray-200 text-gray-600'
              if (isCorrect) cls = 'border-2 border-green-500 bg-green-50 text-green-800 font-semibold'
              if (isUser && !isCorrect) cls = 'border-2 border-red-400 bg-red-50 text-red-800 font-semibold'
              return (
                <div key={key} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${cls}`}>
                  <span className="font-bold">{key}.</span>
                  <span>{val}</span>
                  {isCorrect && <span className="ml-auto text-green-600 text-xs">✓ Correct</span>}
                  {isUser && !isCorrect && <span className="ml-auto text-red-500 text-xs">Your answer</span>}
                </div>
              )
            })}
          </div>
          {!q.userAnswer && (
            <p className="text-sm text-gray-400 italic">You did not answer this question.</p>
          )}
        </div>
      )}
    </div>
  )
}
