'use client'

export default function StatusGrid({ questions, answers, flagged, current, onSelect }) {
  return (
    <div>
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Questions</p>
      <div className="grid grid-cols-7 gap-1.5">
        {questions.map((q, i) => {
          const isAnswered = !!answers[q.id]
          const isFlagged = flagged.includes(q.id)
          const isCurrent = i === current

          let cls = 'w-8 h-8 rounded-lg text-xs font-semibold flex items-center justify-center cursor-pointer transition-all border '
          if (isCurrent) {
            cls += 'bg-blue-600 text-white border-blue-700 scale-110 shadow'
          } else if (isFlagged && isAnswered) {
            cls += 'bg-amber-400 text-white border-amber-500'
          } else if (isFlagged) {
            cls += 'bg-amber-100 text-amber-700 border-amber-400'
          } else if (isAnswered) {
            cls += 'bg-green-500 text-white border-green-600'
          } else {
            cls += 'bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-200'
          }

          return (
            <button key={q.id} className={cls} onClick={() => onSelect(i)} title={`Q${q.id}`}>
              {q.id}
            </button>
          )
        })}
      </div>
    </div>
  )
}
