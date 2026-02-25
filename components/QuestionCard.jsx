'use client'

export default function QuestionCard({ question, index, total, selected, flagged, onAnswer, onFlag }) {
  const options = ['A', 'B', 'C', 'D']

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8 flex-1">
      {/* Question header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full">
            Q{question.id}
          </span>
          {question.topic && (
            <span className="text-xs bg-gray-100 text-gray-500 px-2.5 py-1 rounded-full font-medium">
              {question.topic}
            </span>
          )}
        </div>
        <button
          onClick={onFlag}
          title={flagged ? 'Remove flag' : 'Flag for review'}
          className={`shrink-0 flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
            flagged
              ? 'bg-amber-50 border-amber-400 text-amber-700'
              : 'border-gray-200 text-gray-400 hover:border-amber-300 hover:text-amber-500'
          }`}
        >
          <svg className="w-3.5 h-3.5" fill={flagged ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
          </svg>
          {flagged ? 'Flagged' : 'Flag'}
        </button>
      </div>

      {/* Question text */}
      <p className="text-gray-900 text-base lg:text-lg font-medium leading-relaxed mb-8 whitespace-pre-line">
        {question.question}
      </p>

      {/* Options */}
      <div className="space-y-3">
        {options.map(opt => {
          const isSelected = selected === opt
          return (
            <button
              key={opt}
              onClick={() => onAnswer(opt)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl border-2 text-left transition-all ${
                isSelected
                  ? 'border-blue-600 bg-blue-50 shadow-sm'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
              }`}
            >
              <span className={`shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm transition-colors ${
                isSelected
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-gray-300 text-gray-500'
              }`}>
                {opt}
              </span>
              <span className={`text-sm lg:text-base font-medium ${isSelected ? 'text-blue-900' : 'text-gray-700'}`}>
                {question.options[opt]}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
