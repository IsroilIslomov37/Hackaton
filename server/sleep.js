import { Router } from 'express'
import { getDb } from './db.js'
import { dateKey, lastNDates, minutesOfDay, medianMinutes, formatHHMM } from './time.js'
import {
  SLEEP,
  SHOP,
  BILLING,
  sleepDuration,
  isOnTarget,
  coinsForNight,
  streakAward,
} from './rules.js'

export const sleepRouter = Router()

const WALLET_ID = 'wallet'
const BILLING_ID = 'billing'

/* ------------------------------------------------------------------ wallet */

async function readWallet(db) {
  const doc = await db.collection('wallet').findOne({ _id: WALLET_ID })
  return doc ?? { _id: WALLET_ID, coins: 0, owned: [] }
}

/** Credits coins and records why, so the ledger can explain every movement. */
async function credit(db, awards, date) {
  const total = awards.reduce((sum, a) => sum + a.amount, 0)
  if (total === 0) return 0

  await db
    .collection('wallet')
    .updateOne({ _id: WALLET_ID }, { $inc: { coins: total } }, { upsert: true })
  await db.collection('coinLedger').insertMany(
    awards.map((a) => ({ ...a, date, createdAt: new Date() })),
  )
  return total
}

sleepRouter.get('/wallet', async (_req, res) => {
  const db = await getDb()
  const wallet = await readWallet(db)
  const ledger = await db
    .collection('coinLedger')
    .find({})
    .sort({ createdAt: -1 })
    .limit(12)
    .toArray()

  res.json({ coins: wallet.coins ?? 0, owned: wallet.owned ?? [], ledger })
})

/* -------------------------------------------------------------------- shop */

sleepRouter.get('/shop', async (_req, res) => {
  const db = await getDb()
  const wallet = await readWallet(db)
  res.json({
    coins: wallet.coins ?? 0,
    items: SHOP.map((item) => ({
      ...item,
      owned: (wallet.owned ?? []).includes(item.id),
    })),
  })
})

sleepRouter.post('/shop/buy', async (req, res) => {
  const item = SHOP.find((i) => i.id === req.body.itemId)
  if (!item) return res.status(404).json({ error: 'Unknown item' })

  const db = await getDb()
  const wallet = await readWallet(db)
  const owned = wallet.owned ?? []

  if (!item.consumable && owned.includes(item.id)) {
    return res.status(409).json({ error: 'Already owned' })
  }
  if ((wallet.coins ?? 0) < item.cost) {
    return res.status(402).json({ error: 'Not enough coins', need: item.cost - (wallet.coins ?? 0) })
  }

  // Conditional update: the balance must still be sufficient at write time,
  // so two quick taps cannot spend the same coins twice.
  const { matchedCount } = await db.collection('wallet').updateOne(
    { _id: WALLET_ID, coins: { $gte: item.cost } },
    {
      $inc: { coins: -item.cost },
      ...(item.consumable ? {} : { $addToSet: { owned: item.id } }),
    },
  )
  if (!matchedCount) return res.status(409).json({ error: 'Balance changed, try again' })

  await db.collection('coinLedger').insertOne({
    reason: 'purchase',
    itemId: item.id,
    amount: -item.cost,
    date: dateKey(new Date()),
    createdAt: new Date(),
  })

  const after = await readWallet(db)
  res.json({ coins: after.coins ?? 0, owned: after.owned ?? [] })
})

/* ------------------------------------------------------------------- sleep */

function decorate(log) {
  const minutes = log.durationMinutes
  return {
    ...log,
    hours: Math.floor(minutes / 60),
    mins: minutes % 60,
    onTarget: isOnTarget(minutes),
  }
}

sleepRouter.get('/sleep', async (_req, res) => {
  const db = await getDb()
  const days = lastNDates(7)
  const logs = await db
    .collection('sleepLogs')
    .find({ date: { $in: days } })
    .toArray()

  const byDate = new Map(logs.map((l) => [l.date, l]))
  const nights = days.map((date) => {
    const log = byDate.get(date)
    return log ? decorate(log) : { date, durationMinutes: null }
  })

  const recorded = nights.filter((n) => n.durationMinutes !== null)
  const onTargetCount = recorded.filter((n) => n.onTarget).length
  const avg = recorded.length
    ? Math.round(recorded.reduce((s, n) => s + n.durationMinutes, 0) / recorded.length)
    : null

  const bedtimes = recorded.map((n) => minutesOfDay(n.bedtime))
  const wallet = await readWallet(db)

  res.json({
    days,
    nights,
    target: { min: SLEEP.targetMinMinutes, max: SLEEP.targetMaxMinutes },
    averageMinutes: avg,
    onTargetCount,
    recordedCount: recorded.length,
    streak: await sleepStreak(db),
    typicalBedtime: bedtimes.length ? formatHHMM(medianMinutes(normalise(bedtimes))) : null,
    coins: wallet.coins ?? 0,
  })
})

/**
 * Bedtimes near midnight straddle the day boundary; shifting the late-evening
 * ones negative keeps the median meaningful instead of averaging 23:40 with
 * 00:20 into midday.
 */
function normalise(bedtimes) {
  return bedtimes.map((m) => (m > 12 * 60 ? m - 1440 : m))
}

async function sleepStreak(db) {
  const window = lastNDates(400)
  const logs = await db
    .collection('sleepLogs')
    .find({ date: { $in: window } })
    .toArray()
  const onTarget = new Set(logs.filter((l) => isOnTarget(l.durationMinutes)).map((l) => l.date))

  let streak = 0
  for (let i = window.length - 1; i >= 0; i--) {
    if (!onTarget.has(window[i])) {
      // Today not yet logged should not end a streak that is still alive.
      if (i === window.length - 1) continue
      break
    }
    streak++
  }
  return streak
}

sleepRouter.post('/sleep', async (req, res) => {
  const { bedtime, wakeTime } = req.body
  const valid = (v) => typeof v === 'string' && /^\d{2}:\d{2}$/.test(v)
  if (!valid(bedtime) || !valid(wakeTime)) {
    return res.status(400).json({ error: 'bedtime and wakeTime must be HH:MM' })
  }

  const durationMinutes = sleepDuration(bedtime, wakeTime)
  if (durationMinutes < 60 || durationMinutes > 16 * 60) {
    return res.status(400).json({ error: 'Duration must be between 1 and 16 hours' })
  }

  const db = await getDb()
  const date = typeof req.body.date === 'string' ? req.body.date : dateKey(new Date())

  const existing = await db.collection('sleepLogs').findOne({ date })
  if (existing) {
    await db
      .collection('sleepLogs')
      .updateOne({ date }, { $set: { bedtime, wakeTime, durationMinutes, updatedAt: new Date() } })
    // Editing a night does not mint coins again.
    return res.json({ ...decorate({ date, bedtime, wakeTime, durationMinutes }), earned: 0 })
  }

  const previous = await db
    .collection('sleepLogs')
    .find({ date: { $ne: date } })
    .sort({ date: -1 })
    .limit(7)
    .toArray()

  const priorBedtimes = previous.map((l) => minutesOfDay(l.bedtime))
  const drift = priorBedtimes.length
    ? minutesOfDay(bedtime) - medianMinutes(normalise(priorBedtimes)) - (minutesOfDay(bedtime) > 12 * 60 ? 1440 : 0)
    : null

  await db
    .collection('sleepLogs')
    .insertOne({ date, bedtime, wakeTime, durationMinutes, createdAt: new Date() })

  const awards = coinsForNight({ minutes: durationMinutes, bedtimeDrift: drift })
  const streak = await sleepStreak(db)
  const bonus = streakAward(streak)
  if (bonus) awards.push(bonus)

  const earned = await credit(db, awards, date)
  const wallet = await readWallet(db)

  res.status(201).json({
    ...decorate({ date, bedtime, wakeTime, durationMinutes }),
    earned,
    awards,
    streak,
    coins: wallet.coins ?? 0,
  })
})

/* --------------------------------------------------------------- hydration */

const WATER_GOAL_ML = 2400
const WATER_STEPS = [150, 250, 350, 500]

sleepRouter.get('/water', async (_req, res) => {
  const db = await getDb()
  const today = dateKey(new Date())
  const logs = await db.collection('waterLogs').find({ date: today }).sort({ at: 1 }).toArray()
  const total = logs.reduce((s, l) => s + l.amountMl, 0)

  res.json({
    date: today,
    totalMl: total,
    goalMl: WATER_GOAL_ML,
    remainingMl: Math.max(WATER_GOAL_ML - total, 0),
    percent: Math.min(Math.round((total / WATER_GOAL_ML) * 100), 100),
    steps: WATER_STEPS,
    logs: logs.map((l) => ({ _id: l._id, amountMl: l.amountMl, at: l.at })),
  })
})

sleepRouter.post('/water', async (req, res) => {
  const amountMl = Number(req.body.amountMl)
  if (!Number.isFinite(amountMl) || amountMl <= 0 || amountMl > 2000) {
    return res.status(400).json({ error: 'amountMl must be between 1 and 2000' })
  }

  const db = await getDb()
  const doc = {
    date: dateKey(new Date()),
    amountMl: Math.round(amountMl),
    at: new Date(),
  }

  // An idempotency key lets a retried tap land once, which matters when the
  // primary action is a single button pressed on a flaky connection.
  const key = req.body.idempotencyKey
  if (typeof key === 'string' && key) {
    const existing = await db.collection('waterLogs').findOne({ idempotencyKey: key })
    if (existing) return res.status(200).json({ _id: existing._id, duplicate: true })
    doc.idempotencyKey = key
  }

  const { insertedId } = await db.collection('waterLogs').insertOne(doc)
  res.status(201).json({ ...doc, _id: insertedId })
})

sleepRouter.delete('/water/:id', async (req, res) => {
  const db = await getDb()
  const { ObjectId } = await import('mongodb')
  if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ error: 'Malformed id' })

  const { deletedCount } = await db
    .collection('waterLogs')
    .deleteOne({ _id: new ObjectId(req.params.id) })
  if (!deletedCount) return res.status(404).json({ error: 'Not found' })
  res.status(204).end()
})

/* ----------------------------------------------------------------- billing */

sleepRouter.get('/billing', async (_req, res) => {
  const db = await getDb()
  let doc = await db.collection('billing').findOne({ _id: BILLING_ID })

  if (!doc) {
    doc = { _id: BILLING_ID, plan: 'trial', trialStartedAt: new Date() }
    await db.collection('billing').insertOne(doc)
  }

  const started = new Date(doc.trialStartedAt)
  const elapsedDays = Math.floor((Date.now() - started.getTime()) / 86400000)
  const daysLeft = Math.max(BILLING.trialDays - elapsedDays, 0)

  res.json({
    plan: doc.plan,
    selectedPlan: doc.selectedPlan ?? null,
    trialDaysLeft: doc.plan === 'trial' ? daysLeft : null,
    trialExpired: doc.plan === 'trial' && daysLeft === 0,
    pricing: {
      monthlyUsd: BILLING.monthlyUsd,
      yearlyUsd: BILLING.yearlyUsd,
      yearlyListUsd: BILLING.yearlyListUsd,
      yearlySavingUsd: BILLING.yearlySavingUsd,
      trialDays: BILLING.trialDays,
    },
  })
})

/**
 * Records an intent to subscribe. There is no payment provider wired up, and
 * no card details are collected anywhere — the entitlement layer is kept
 * separate so a provider can be attached later without touching the product.
 */
sleepRouter.post('/billing/select', async (req, res) => {
  const plan = req.body.plan
  if (!['monthly', 'yearly'].includes(plan)) {
    return res.status(400).json({ error: 'plan must be monthly or yearly' })
  }

  const db = await getDb()
  await db
    .collection('billing')
    .updateOne(
      { _id: BILLING_ID },
      { $set: { selectedPlan: plan, selectedAt: new Date() } },
      { upsert: true },
    )
  res.json({ ok: true, selectedPlan: plan, checkout: 'not-configured' })
})
