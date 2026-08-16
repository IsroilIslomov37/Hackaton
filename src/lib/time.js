/** Local-time date key, YYYY-MM-DD. Sorts lexicographically, which the week views rely on. */
export function dateKey(value) {
  const d = value instanceof Date ? value : new Date(value)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

/** Accepts a Date, an ISO string or "HH:MM"; returns minutes since local midnight. */
export function minutesOfDay(value) {
  if (typeof value === 'string' && /^\d{2}:\d{2}$/.test(value)) {
    const [h, m] = value.split(':').map(Number)
    return h * 60 + m
  }
  const d = value instanceof Date ? value : new Date(value)
  return d.getHours() * 60 + d.getMinutes()
}

export function formatHHMM(minutes) {
  const total = ((Math.round(minutes) % 1440) + 1440) % 1440
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`
}

/**
 * Median rather than mean: one 3am dose after a late shift should not drag
 * the whole suggestion with it.
 */
export function medianMinutes(samples) {
  const sorted = [...samples].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

/** The last n local dates ending today, oldest first. */
export function lastNDates(n) {
  const out = []
  const today = new Date()
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    out.push(dateKey(d))
  }
  return out
}

/**
 * Bedtimes near midnight straddle the day boundary; shifting the late-evening
 * ones negative keeps a median meaningful instead of averaging 23:40 with
 * 00:20 into midday.
 */
export function normaliseBedtimes(minutes) {
  return minutes.map((m) => (m > 12 * 60 ? m - 1440 : m))
}
