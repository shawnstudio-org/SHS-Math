// ─── Constants ────────────────────────────────────────────
const SESSION_KEY = 'shs_test_session'
const RESULTS_KEY = 'shs_test_results'

// Default session shape
const defaultSession = () => ({
  answers: {},      // { [questionId]: 'A'|'B'|'C'|'D' }
  flagged: [],      // [questionId, ...]
  remainingTime: null,  // seconds
  startedAt: null,
  submitted: false,
})

// ─── Session ──────────────────────────────────────────────
export function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if (!raw) return defaultSession()
    return { ...defaultSession(), ...JSON.parse(raw) }
  } catch {
    return defaultSession()
  }
}

export function saveSession(session) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  } catch {}
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}

// ─── Results ──────────────────────────────────────────────
export function saveResults(results) {
  try {
    localStorage.setItem(RESULTS_KEY, JSON.stringify(results))
  } catch {}
}

export function loadResults() {
  try {
    const raw = localStorage.getItem(RESULTS_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}
