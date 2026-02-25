'use client'

export default function SubmitModal({ answeredCount, unansweredCount, flaggedCount, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onCancel} />
      <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Submit Test?</h2>
        <p className="text-gray-500 text-sm mb-6">Please review before submitting. You cannot change answers after submission.</p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-green-700">{answeredCount}</p>
            <p className="text-xs text-green-600 mt-1">Answered</p>
          </div>
          <div className="bg-red-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-red-600">{unansweredCount}</p>
            <p className="text-xs text-red-500 mt-1">Unanswered</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-amber-600">{flaggedCount}</p>
            <p className="text-xs text-amber-500 mt-1">Flagged</p>
          </div>
        </div>

        {unansweredCount > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-6 text-sm text-amber-800">
            You have <strong>{unansweredCount}</strong> unanswered question{unansweredCount !== 1 ? 's' : ''}. Unanswered questions count as incorrect.
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 px-4 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
          >
            Continue Test
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  )
}
