'use client'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { clearSession } from '../lib/storage'

export default function HomePage() {
  const router = useRouter()
  const [hasSession, setHasSession] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('shs_test_session')
    if (saved) setHasSession(true)
  }, [])

  function startFresh() {
    clearSession()
    router.push('/test')
  }

  function resumeSession() {
    router.push('/test')
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-xl w-full">
        {/* Header card */}
        <div className="bg-white rounded-2xl shadow-md p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-blue-600 uppercase tracking-wide">NSW Selective High School</p>
              <h1 className="text-2xl font-bold text-gray-900">Mathematics Practice Test</h1>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-blue-50 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-blue-700">35</p>
              <p className="text-xs text-blue-600 mt-1">Questions</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-green-700">40</p>
              <p className="text-xs text-green-600 mt-1">Minutes</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-purple-700">MCQ</p>
              <p className="text-xs text-purple-600 mt-1">4 Options</p>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8">
            <h2 className="font-semibold text-amber-900 mb-2">Instructions</h2>
            <ul className="space-y-1 text-sm text-amber-800">
              <li>• Time allowed: <strong>40 minutes</strong></li>
              <li>• Calculator is <strong>not</strong> allowed</li>
              <li>• Answer all 35 questions</li>
              <li>• Choose the best answer (A / B / C / D)</li>
              <li>• Your answers are auto-saved if you refresh</li>
              <li>• You can flag questions to review later</li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={startFresh}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 px-6 rounded-xl transition-colors text-lg"
            >
              {hasSession ? 'Start New Test' : 'Start Test'}
            </button>
            {hasSession && (
              <button
                onClick={resumeSession}
                className="w-full bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold py-3 px-6 rounded-xl transition-colors"
              >
                Resume Previous Attempt
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-gray-400">
          Your progress is saved locally in your browser.
        </p>
      </div>
    </main>
  )
}
