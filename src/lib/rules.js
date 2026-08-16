/**
 * Product rules in one place: sleep targets, coin economy, shop, billing.
 * Kept out of the route handlers so the numbers can be tuned without
 * touching request/response code, and so the frontend can read the same
 * catalogue instead of hardcoding a second copy.
 */

export const SLEEP_RECOMMENDATIONS = [
  { maxAge: 0.25, min: 14, max: 17 },
  { maxAge: 1, min: 12, max: 16 },
  { maxAge: 2, min: 11, max: 14 },
  { maxAge: 5, min: 10, max: 13 },
  { maxAge: 12, min: 9, max: 12 },
  { maxAge: 18, min: 8, max: 10 },
  { maxAge: 64, min: 7, max: 9 },
  { maxAge: 999, min: 7, max: 8 },
];

export function getSleepTarget(age) {
  const parsedAge = Number(age) || 30; // Default to adult if invalid
  const rec = SLEEP_RECOMMENDATIONS.find(r => parsedAge <= r.maxAge) || SLEEP_RECOMMENDATIONS[6];
  return {
    targetMinMinutes: rec.min * 60,
    targetMaxMinutes: rec.max * 60,
    bedtimeDriftMinutes: 45,
  };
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
  { id: '1-month-sub', cost: 1000, category: 'subscription', consumable: true },
  { id: '3-month-sub', cost: 2500, category: 'subscription', consumable: true },
  { id: '12-month-sub', cost: 8000, category: 'subscription', consumable: true },
  { id: 'fitness-watch', cost: 20000, category: 'physical' },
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

export function isOnTarget(minutes, target) {
  return minutes >= target.targetMinMinutes && minutes <= target.targetMaxMinutes
}

/**
 * Coins for one night. Returns the individual reasons too, so the wallet can
 * show why it moved rather than a bare number.
 */
export function coinsForNight({ minutes, bedtimeDrift, target }) {
  const awards = [{ reason: 'logged', amount: COINS.logged }]
  if (isOnTarget(minutes, target)) awards.push({ reason: 'onTarget', amount: COINS.onTarget })
  if (bedtimeDrift !== null && Math.abs(bedtimeDrift) <= target.bedtimeDriftMinutes) {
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
