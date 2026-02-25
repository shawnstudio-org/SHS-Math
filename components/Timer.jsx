'use client'
import { useEffect, useRef } from 'react'

function fmt(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export default function Timer({ initialSeconds, onTick, onExpire }) {
  const secRef = useRef(initialSeconds)

  useEffect(() => {
    secRef.current = initialSeconds
  }, [initialSeconds])

  useEffect(() => {
    const id = setInterval(() => {
      const next = secRef.current - 1
      if (next <= 0) {
        clearInterval(id)
        secRef.current = 0
        onTick(0)
        onExpire()
      } else {
        secRef.current = next
        onTick(next)
      }
    }, 1000)
    return () => clearInterval(id)
  }, [onTick, onExpire])

  const remaining = initialSeconds
  const urgent = remaining <= 300  // last 5 min

  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono text-sm font-semibold ${
      urgent ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-gray-100 text-gray-700'
    }`}>
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      {fmt(remaining)}
    </div>
  )
}
