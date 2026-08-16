import {
  dateKey,
  lastNDates,
  minutesOfDay,
  medianMinutes,
  formatHHMM,
  normaliseBedtimes,
} from './time'
import {
  getSleepTarget,
  SHOP,
  BILLING,
  sleepDuration,
  isOnTarget,
  coinsForNight,
  streakAward,
} from './rules'

const KEY = 'vaqtida.v2' // bumped version to wipe old med data

const MIN_SAMPLES_FOR_SUGGESTION = 3
const MIN_DRIFT_MINUTES = 25
const WATER_GOAL_ML = 2400
const WATER_STEPS = [150, 250, 350, 500]

const uid = () =>
  globalThis.crypto?.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(36).slice(2)}`

function emptyState() {
  return {
    sleepLogs: [],
    waterLogs: [],
    coinLedger: [],
    wallet: { coins: 0, owned: [] },
    settings: { enabled: false, caregiverName: '', notifyAfterMinutes: 60, age: 30 },
    billing: { plan: 'trial', trialStartedAt: new Date().toISOString(), selectedPlan: null },
  }
}

function read() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    return { ...emptyState(), ...JSON.parse(raw) }
  } catch {
    return null
  }
}

function write(state) {
  localStorage.setItem(KEY, JSON.stringify(state))
  return state
}

function load() {
  return read() ?? write(seedState())
}

const SEED_NIGHTS = [
  { bedtime: '01:10', wakeTime: '07:00' },
  { bedtime: '00:40', wakeTime: '07:05' },
  { bedtime: '23:50', wakeTime: '07:10' },
  { bedtime: '23:35', wakeTime: '07:00' },
  { bedtime: '23:20', wakeTime: '07:15' },
  { bedtime: '23:30', wakeTime: '07:20' },
  { bedtime: '23:15', wakeTime: '07:05' },
]

export function seedState() {
  const state = emptyState()
  const days = lastNDates(7)

  state.sleepLogs = days.slice(0, SEED_NIGHTS.length).map((date, i) => ({
    date,
    bedtime: SEED_NIGHTS[i].bedtime,
    wakeTime: SEED_NIGHTS[i].wakeTime,
    durationMinutes: sleepDuration(SEED_NIGHTS[i].bedtime, SEED_NIGHTS[i].wakeTime),
  }))

  state.wallet = { coins: 340, owned: [] }
  return state
}

export const store = {
  today() {
    const state = load()
    const today = dateKey(new Date())
    const log = state.sleepLogs.find(l => l.date === today)
    const target = getSleepTarget(state.settings.age)
    
    // We repurpose today() to return current sleep stats/status
    return {
      date: today,
      streak: sleepStreak(state),
      logged: !!log,
      target,
    }
  },

  week() {
    // We repurpose week() to return sleep schedule consistency
    const state = load()
    const days = lastNDates(7)
    const target = getSleepTarget(state.settings.age)

    const cells = days.map((date) => {
      const log = state.sleepLogs.find(l => l.date === date)
      if (!log) return { date, status: 'missed' }
      return {
        date,
        status: isOnTarget(log.durationMinutes, target) ? 'taken' : 'missed',
        durationMinutes: log.durationMinutes,
      }
    })

    return { days, rows: [{ id: 'sleep', name: 'Uyqu', cells, adherence: Math.round(cells.filter(c => c.status === 'taken').length / 7 * 100) }] }
  },

  sleep() {
    const state = load()
    const days = lastNDates(7)
    const byDate = new Map(state.sleepLogs.map((l) => [l.date, l]))
    const target = getSleepTarget(state.settings.age)

    const nights = days.map((date) => {
      const log = byDate.get(date)
      if (!log) return { date, durationMinutes: null }
      return {
        ...log,
        hours: Math.floor(log.durationMinutes / 60),
        mins: log.durationMinutes % 60,
        onTarget: isOnTarget(log.durationMinutes, target),
      }
    })

    const recorded = nights.filter((n) => n.durationMinutes !== null)
    const bedtimes = recorded.map((n) => minutesOfDay(n.bedtime))

    return {
      days,
      nights,
      target: { min: target.targetMinMinutes, max: target.targetMaxMinutes },
      averageMinutes: recorded.length
        ? Math.round(recorded.reduce((s, n) => s + n.durationMinutes, 0) / recorded.length)
        : null,
      onTargetCount: recorded.filter((n) => n.onTarget).length,
      recordedCount: recorded.length,
      streak: sleepStreak(state),
      typicalBedtime: bedtimes.length
        ? formatHHMM(medianMinutes(normaliseBedtimes(bedtimes)))
        : null,
      coins: state.wallet.coins,
      settings: state.settings,
    }
  },

  logSleep({ bedtime, wakeTime }) {
    const ok = (v) => typeof v === 'string' && /^\d{2}:\d{2}$/.test(v)
    if (!ok(bedtime) || !ok(wakeTime)) throw new Error('Vaqt HH:MM ko‘rinishida')

    const durationMinutes = sleepDuration(bedtime, wakeTime)
    if (durationMinutes < 60 || durationMinutes > 16 * 60) {
      throw new Error('Davomiylik 1 dan 16 soatgacha bo‘lishi kerak')
    }

    const state = load()
    const date = dateKey(new Date())
    const existing = state.sleepLogs.find((l) => l.date === date)
    const target = getSleepTarget(state.settings.age)

    if (existing) {
      Object.assign(existing, { bedtime, wakeTime, durationMinutes })
      write(state)
      return { earned: 0, awards: [] }
    }

    const priorBedtimes = state.sleepLogs
      .slice(-7)
      .map((l) => minutesOfDay(l.bedtime))
    const drift = priorBedtimes.length
      ? normaliseBedtimes([minutesOfDay(bedtime)])[0] -
        medianMinutes(normaliseBedtimes(priorBedtimes))
      : null

    state.sleepLogs.push({ date, bedtime, wakeTime, durationMinutes })

    const awards = coinsForNight({ minutes: durationMinutes, bedtimeDrift: drift, target })
    const bonus = streakAward(sleepStreak(state))
    if (bonus) awards.push(bonus)

    const earned = credit(state, awards, date)
    write(state)
    return { earned, awards, coins: state.wallet.coins }
  },

  water() {
    const state = load()
    const today = dateKey(new Date())
    const logs = state.waterLogs.filter((l) => l.date === today)
    const total = logs.reduce((s, l) => s + l.amountMl, 0)

    return {
      date: today,
      totalMl: total,
      goalMl: WATER_GOAL_ML,
      remainingMl: Math.max(WATER_GOAL_ML - total, 0),
      percent: Math.min(Math.round((total / WATER_GOAL_ML) * 100), 100),
      steps: WATER_STEPS,
      logs,
    }
  },

  addWater(amountMl) {
    const n = Number(amountMl)
    if (!Number.isFinite(n) || n <= 0 || n > 2000) throw new Error('1 dan 2000 ml gacha')
    const state = load()
    state.waterLogs.push({
      id: uid(),
      date: dateKey(new Date()),
      amountMl: Math.round(n),
      at: new Date().toISOString(),
    })
    write(state)
  },

  removeWater(id) {
    const state = load()
    state.waterLogs = state.waterLogs.filter((l) => l.id !== id)
    write(state)
  },

  shop() {
    const state = load()
    return {
      coins: state.wallet.coins,
      items: SHOP.map((item) => ({ ...item, owned: state.wallet.owned.includes(item.id) })),
    }
  },

  wallet() {
    const state = load()
    return {
      coins: state.wallet.coins,
      owned: state.wallet.owned,
      ledger: [...state.coinLedger].reverse().slice(0, 12),
    }
  },

  buy(itemId) {
    const item = SHOP.find((i) => i.id === itemId)
    if (!item) throw new Error('Noma’lum narsa')

    const state = load()
    if (!item.consumable && state.wallet.owned.includes(item.id)) {
      throw new Error('Allaqachon olingan')
    }
    if (state.wallet.coins < item.cost) {
      throw new Error(`Tanga yetarli emas: yana ${item.cost - state.wallet.coins}`)
    }

    state.wallet.coins -= item.cost
    if (!item.consumable) state.wallet.owned.push(item.id)
    state.coinLedger.push({
      reason: 'purchase',
      itemId: item.id,
      amount: -item.cost,
      date: dateKey(new Date()),
    })
    write(state)
  },

  settings() {
    return load().settings
  },

  saveSettings(patch) {
    const state = load()
    state.settings = { ...state.settings, ...patch }
    write(state)
  },

  billing() {
    const state = load()
    const started = new Date(state.billing.trialStartedAt)
    const elapsedDays = Math.floor((Date.now() - started.getTime()) / 86400000)
    const daysLeft = Math.max(BILLING.trialDays - elapsedDays, 0)

    return {
      plan: state.billing.plan,
      selectedPlan: state.billing.selectedPlan,
      trialDaysLeft: state.billing.plan === 'trial' ? daysLeft : null,
      trialExpired: state.billing.plan === 'trial' && daysLeft === 0,
      pricing: {
        monthlyUsd: BILLING.monthlyUsd,
        yearlyUsd: BILLING.yearlyUsd,
        yearlyListUsd: BILLING.yearlyListUsd,
        yearlySavingUsd: BILLING.yearlySavingUsd,
        trialDays: BILLING.trialDays,
      },
    }
  },

  selectPlan(plan) {
    if (!['monthly', 'yearly'].includes(plan)) throw new Error('monthly yoki yearly')
    const state = load()
    state.billing.selectedPlan = plan
    write(state)
  },

  stats() {
    const state = load()
    const days = lastNDates(30)
    const logs = state.sleepLogs.filter((l) => days.includes(l.date))
    const target = getSleepTarget(state.settings.age)
    const onTarget = logs.filter((l) => isOnTarget(l.durationMinutes, target)).length

    return {
      published: PUBLISHED,
      projection: PROJECTION,
      you: {
        nightsRecorded: logs.length,
        onTargetNights: onTarget,
        averageMinutes: logs.length
          ? Math.round(logs.reduce((s, l) => s + l.durationMinutes, 0) / logs.length)
          : null,
        windowDays: 30,
        enoughData: logs.length >= 5,
      },
    }
  },

  reset() {
    write(seedState())
  },

  clear() {
    localStorage.removeItem(KEY)
    write(emptyState())
  },

  exportJson() {
    return JSON.stringify(load(), null, 2)
  },
}

function credit(state, awards, date) {
  const total = awards.reduce((s, a) => s + a.amount, 0)
  state.wallet.coins += total
  for (const a of awards) state.coinLedger.push({ ...a, date })
  return total
}

function sleepStreak(state) {
  const window = lastNDates(400)
  const target = getSleepTarget(state.settings.age)
  const onTarget = new Set(
    state.sleepLogs.filter((l) => isOnTarget(l.durationMinutes, target)).map((l) => l.date),
  )
  let streak = 0
  for (let i = window.length - 1; i >= 0; i--) {
    if (!onTarget.has(window[i])) {
      if (i === window.length - 1) continue
      break
    }
    streak++
  }
  return streak
}

const PUBLISHED = [
  { id: 'adults-short-sleep', value: 33, unit: '%', source: 'Global Data' },
  { id: 'recommended-hours', value: '7–9', unit: 'h', source: 'NSF / CDC' },
  { id: 'teen-short-sleep', value: 70, unit: '%', source: 'Global Data' },
]

const PROJECTION = {
  kind: 'projection',
  weeks: [1, 2, 3, 4, 5, 6, 7, 8],
  series: [
    { id: 'withApp', points: [4.0, 4.3, 4.7, 5.0, 5.3, 5.6, 5.8, 6.0] },
    { id: 'without', points: [4.0, 4.0, 3.9, 4.1, 4.0, 3.9, 4.0, 4.0] },
  ],
}
