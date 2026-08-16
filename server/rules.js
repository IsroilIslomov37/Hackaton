/**
 * Product rules in one place: sleep targets, coin economy, shop, billing.
 * Kept out of the route handlers so the numbers can be tuned without
 * touching request/response code, and so the frontend can read the same
 * catalogue instead of hardcoding a second copy.
 */

// Adult sleep guidance from the US CDC and the American Academy of Sleep
// Medicine: 7 hours or more per night. We treat 7–9h as "on target" and never
// present this as a personal medical recommendation.
export const SLEEP = {
  targetMinMinutes: 7 * 60,
  targetMaxMinutes: 9 * 60,
  // Bedtime consistency matters as much as duration; this is the window we
  // consider "kept the schedule".
  bedtimeDriftMinutes: 45,
}

export const COINS = {
  logged: 10, // any night recorded
  onTarget: 25, // duration inside the target band
  consistent: 15, // bedtime close to the personal average
  streak7: 100,
  streak30: 500,
  streak365: 5000,
}

export const SHOP = [
  { id: 'theme-night', cost: 150, category: 'theme' },
  { id: 'theme-sunrise', cost: 150, category: 'theme' },
  { id: 'streak-freeze', cost: 300, category: 'utility', consumable: true },
  { id: 'insight-pack', cost: 450, category: 'feature' },
  { id: 'family-seat', cost: 600, category: 'feature' },
  { id: 'report-pdf', cost: 250, category: 'utility', consumable: true },
]

export const BILLING = {
  trialDays: 7,
  monthlyUsd: 9,
  yearlyUsd: 90,
  yearlyListUsd: 108, // 12 × 9, shown struck through
  get yearlySavingUsd() {
    return this.yearlyListUsd - this.yearlyUsd
  },
}

/** Minutes slept, tolerating a bedtime before midnight and a wake time after. */
export function sleepDuration(bedtime, wakeTime) {
  const toMin = (hhmm) => {
    const [h, m] = hhmm.split(':').map(Number)
    return h * 60 + m
  }
  const start = toMin(bedtime)
  const end = toMin(wakeTime)
  return end > start ? end - start : end + 1440 - start
}

export function isOnTarget(minutes) {
  return minutes >= SLEEP.targetMinMinutes && minutes <= SLEEP.targetMaxMinutes
}

/**
 * Coins for one night. Returns the individual reasons too, so the wallet can
 * show why it moved rather than a bare number.
 */
export function coinsForNight({ minutes, bedtimeDrift }) {
  const awards = [{ reason: 'logged', amount: COINS.logged }]
  if (isOnTarget(minutes)) awards.push({ reason: 'onTarget', amount: COINS.onTarget })
  if (bedtimeDrift !== null && Math.abs(bedtimeDrift) <= SLEEP.bedtimeDriftMinutes) {
    awards.push({ reason: 'consistent', amount: COINS.consistent })
  }
  return awards
}

export function streakAward(streak) {
  if (streak === 365) return { reason: 'streak365', amount: COINS.streak365 }
  if (streak === 30) return { reason: 'streak30', amount: COINS.streak30 }
  if (streak === 7) return { reason: 'streak7', amount: COINS.streak7 }
  return null
}
