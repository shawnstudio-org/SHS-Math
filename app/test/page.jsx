'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import questions from '../../questions.json'
import { loadSession, saveSession, saveResults } from '../../lib/storage'
import QuestionCard from '../../components/QuestionCard'
import StatusGrid from '../../components/StatusGrid'
import Timer from '../../components/Timer'
import SubmitModal from '../../components/SubmitModal'

// Total test duration in seconds (configurable here)
const TEST_DURATION_SECONDS = 40 * 60

export default function TestPage() {
  const router = useRouter()
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const [flagged, setFlagged] = useState([])
  const [remainingTime, setRemainingTime] = useState(TEST_DURATION_SECONDS)
  const [showModal, setShowModal] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const sessionRef = useRef(null)

  // Load persisted session on mount
  useEffect(() => {
    const session = loadSession()
    if (session.submitted) {
      router.replace('/results')
      return
    }
    setAnswers(session.answers || {})
    setFlagged(session.flagged || [])
    setRemainingTime(session.remainingTime ?? TEST_DURATION_SECONDS)
    sessionRef.current = session
  }, [router])

  // Persist on every change
  useEffect(() => {
    const session = {
      answers,
      flagged,
      remainingTime,
      submitted: false,
      startedAt: sessionRef.current?.startedAt || Date.now(),
    }
    saveSession(session)
  }, [answers, flagged, remainingTime])

  const handleAnswer = useCallback((qId, option) => {
    setAnswers(prev => ({ ...prev, [qId]: option }))
  }, [])

  const toggleFlag = useCallback((qId) => {
    setFlagged(prev =>
      prev.includes(qId) ? prev.filter(id => id !== qId) : [...prev, qId]
    )
  }, [])

  const handleTimeUp = useCallback(() => {
    submitTest()
  }, [answers, flagged]) // eslint-disable-line

  function submitTest() {
    const results = {
      answers,
      flagged,
      questions: questions.map(q => ({
        id: q.id,
        question: q.question,
        options: q.options,
        correctOption: q.correctOption,
        topic: q.topic,
        userAnswer: answers[q.id] || null,
        correct: answers[q.id] === q.correctOption,
      })),
      score: questions.filter(q => answers[q.id] === q.correctOption).length,
      total: questions.length,
      submittedAt: Date.now(),
    }
    saveResults(results)
    saveSession({ ...loadSession(), submitted: true })
    router.push('/results')
  }

  const q = questions[current]
  const answeredCount = Object.keys(answers).length
  const unansweredCount = questions.length - answeredCount

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(o => !o)}
              className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100"
              aria-label="Toggle question list"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <span className="font-semibold text-gray-900 text-sm">
              NSW Maths Practice Test
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500 hidden sm:block">
              {answeredCount}/{questions.length} answered
            </span>
            <Timer
              initialSeconds={remainingTime}
              onTick={setRemainingTime}
              onExpire={handleTimeUp}
            />
            <button
              onClick={() => setShowModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Submit
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 max-w-5xl mx-auto w-full">
        {/* Sidebar – desktop always visible, mobile toggle */}
        <aside
          className={`${
            sidebarOpen ? 'fixed inset-0 z-20 flex' : 'hidden'
          } lg:relative lg:flex lg:inset-auto lg:z-auto lg:w-64 lg:shrink-0`}
        >
          {/* Overlay for mobile */}
          {sidebarOpen && (
            <div
              className="fixed inset-0 bg-black/40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}
          <div className="relative z-10 w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto">
            <div className="flex items-center justify-between mb-4 lg:hidden">
              <span className="font-semibold text-sm text-gray-700">Questions</span>
              <button onClick={() => setSidebarOpen(false)} className="text-gray-500">✕</button>
            </div>
            <StatusGrid
              questions={questions}
              answers={answers}
              flagged={flagged}
              current={current}
              onSelect={i => { setCurrent(i); setSidebarOpen(false) }}
            />
            <div className="mt-4 pt-4 border-t border-gray-100 space-y-1 text-xs text-gray-500">
              <div className="flex items-center gap-2"><span className="w-5 h-5 rounded bg-blue-600 inline-block"/><span>Current</span></div>
              <div className="flex items-center gap-2"><span className="w-5 h-5 rounded bg-green-500 inline-block"/><span>Answered</span></div>
              <div className="flex items-center gap-2"><span className="w-5 h-5 rounded bg-gray-200 inline-block"/><span>Unanswered</span></div>
              <div className="flex items-center gap-2"><span className="w-5 h-5 rounded bg-amber-400 inline-block"/><span>Flagged</span></div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-4 lg:p-8 flex flex-col">
          <QuestionCard
            question={q}
            index={current}
            total={questions.length}
            selected={answers[q.id]}
            flagged={flagged.includes(q.id)}
            onAnswer={opt => handleAnswer(q.id, opt)}
            onFlag={() => toggleFlag(q.id)}
          />

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={() => setCurrent(i => Math.max(0, i - 1))}
              disabled={current === 0}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-medium text-sm hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              ← Previous
            </button>

            <span className="text-sm text-gray-400">
              {current + 1} / {questions.length}
            </span>

            {current < questions.length - 1 ? (
              <button
                onClick={() => setCurrent(i => i + 1)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-medium text-sm transition-colors"
              >
                Finish & Submit
              </button>
            )}
          </div>
        </main>
      </div>

      {showModal && (
        <SubmitModal
          answeredCount={answeredCount}
          unansweredCount={unansweredCount}
          flaggedCount={flagged.length}
          onConfirm={submitTest}
          onCancel={() => setShowModal(false)}
        />
      )}
    </div>
  )
}
