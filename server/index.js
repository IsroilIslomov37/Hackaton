import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { ObjectId } from 'mongodb'
import { getDb } from './db.js'
import { dateKey, minutesOfDay, medianMinutes, formatHHMM, lastNDates } from './time.js'

const app = express()
app.use(cors())
app.use(express.json())

// A suggestion needs this many observed doses before it is worth showing,
// and the gap has to be big enough that shifting the reminder is meaningful.
const MIN_SAMPLES_FOR_SUGGESTION = 3
const MIN_DRIFT_MINUTES = 25

function oid(id, res) {
  if (!ObjectId.isValid(id)) {
    res.status(400).json({ error: 'Malformed id' })
    return null
  }
  return new ObjectId(id)
}

app.get('/api/health', async (_req, res) => {
  const db = await getDb()
  await db.command({ ping: 1 })
  res.json({ ok: true, db: db.databaseName })
})

// ---------------------------------------------------------------- medications

app.get('/api/meds', async (_req, res) => {
  const db = await getDb()
  const meds = await db
    .collection('medications')
    .find({ active: { $ne: false } })
    .sort({ scheduledTime: 1 })
    .toArray()
  res.json(meds)
})

app.post('/api/meds', async (req, res) => {
  const name = String(req.body.name ?? '').trim()
  const scheduledTime = String(req.body.scheduledTime ?? '').trim()

  if (!name) return res.status(400).json({ error: 'Название не может быть пустым' })
  if (!/^\d{2}:\d{2}$/.test(scheduledTime)) {
    return res.status(400).json({ error: 'Время должно быть в формате ЧЧ:ММ' })
  }

  const db = await getDb()
  const doc = {
    name,
    note: String(req.body.note ?? '').trim(),
    scheduledTime,
    active: true,
    createdAt: new Date(),
  }
  const { insertedId } = await db.collection('medications').insertOne(doc)
  res.status(201).json({ ...doc, _id: insertedId })
})

app.patch('/api/meds/:id', async (req, res) => {
  const _id = oid(req.params.id, res)
  if (!_id) return

  const patch = {}
  if (req.body.scheduledTime !== undefined) {
    if (!/^\d{2}:\d{2}$/.test(req.body.scheduledTime)) {
      return res.status(400).json({ error: 'Время должно быть в формате ЧЧ:ММ' })
    }
    patch.scheduledTime = req.body.scheduledTime
  }
  if (req.body.name !== undefined) patch.name = String(req.body.name).trim()

  const db = await getDb()
  const med = await db
    .collection('medications')
    .findOneAndUpdate({ _id }, { $set: patch }, { returnDocument: 'after' })
  if (!med) return res.status(404).json({ error: 'Not found' })

  // Pending doses still point at the old time; move today's along with it.
  if (patch.scheduledTime) {
    await db
      .collection('doses')
      .updateMany(
        { medicationId: _id, date: dateKey(new Date()), takenAt: null },
        { $set: { scheduledTime: patch.scheduledTime } },
      )
  }
  res.json(med)
})

// Soft delete: the dose history stays, so past weeks remain truthful.
app.delete('/api/meds/:id', async (req, res) => {
  const _id = oid(req.params.id, res)
  if (!_id) return

  const db = await getDb()
  const { matchedCount } = await db
    .collection('medications')
    .updateOne({ _id }, { $set: { active: false, deactivatedAt: new Date() } })
  if (!matchedCount) return res.status(404).json({ error: 'Not found' })
  res.status(204).end()
})

// ----------------------------------------------------------------------- today

/** Materialises today's dose row for each active medication, once. */
async function ensureTodayDoses(db, meds, today) {
  const existing = await db
    .collection('doses')
    .find({ date: today, medicationId: { $in: meds.map((m) => m._id) } })
    .toArray()

  const seen = new Set(existing.map((d) => String(d.medicationId)))
  const missing = meds
    .filter((m) => !seen.has(String(m._id)))
    .map((m) => ({
      medicationId: m._id,
      date: today,
      scheduledTime: m.scheduledTime,
      takenAt: null,
      status: 'pending',
    }))

  if (missing.length) {
    await db.collection('doses').insertMany(missing)
    return [...existing, ...missing]
  }
  return existing
}

app.get('/api/today', async (_req, res) => {
  const db = await getDb()
  const today = dateKey(new Date())
  const meds = await db
    .collection('medications')
    .find({ active: { $ne: false } })
    .sort({ scheduledTime: 1 })
    .toArray()

  const doses = await ensureTodayDoses(db, meds, today)
  const byMed = new Map(doses.map((d) => [String(d.medicationId), d]))

  res.json({
    date: today,
    items: meds.map((m) => {
      const dose = byMed.get(String(m._id))
      return {
        medicationId: m._id,
        doseId: dose?._id ?? null,
        name: m.name,
        note: m.note ?? '',
        scheduledTime: m.scheduledTime,
        status: dose?.status ?? 'pending',
        takenAt: dose?.takenAt ?? null,
      }
    }),
  })
})

app.post('/api/doses/:id/take', async (req, res) => {
  const _id = oid(req.params.id, res)
  if (!_id) return

  const db = await getDb()
  const takenAt = req.body.takenAt ? new Date(req.body.takenAt) : new Date()
  const dose = await db
    .collection('doses')
    .findOneAndUpdate(
      { _id },
      { $set: { takenAt, status: 'taken' } },
      { returnDocument: 'after' },
    )
  if (!dose) return res.status(404).json({ error: 'Not found' })
  res.json(dose)
})

app.post('/api/doses/:id/undo', async (req, res) => {
  const _id = oid(req.params.id, res)
  if (!_id) return

  const db = await getDb()
  const dose = await db
    .collection('doses')
    .findOneAndUpdate(
      { _id },
      { $set: { takenAt: null, status: 'pending' } },
      { returnDocument: 'after' },
    )
  if (!dose) return res.status(404).json({ error: 'Not found' })
  res.json(dose)
})

// ------------------------------------------------------------------ the week

app.get('/api/week', async (_req, res) => {
  const db = await getDb()
  const days = lastNDates(7)
  const today = days[days.length - 1]

  const meds = await db
    .collection('medications')
    .find({ active: { $ne: false } })
    .sort({ scheduledTime: 1 })
    .toArray()

  await ensureTodayDoses(db, meds, today)

  const doses = await db
    .collection('doses')
    .find({ date: { $in: days }, medicationId: { $in: meds.map((m) => m._id) } })
    .toArray()

  const key = (medId, date) => `${medId}|${date}`
  const byKey = new Map(doses.map((d) => [key(String(d.medicationId), d.date), d]))

  const rows = meds.map((med) => {
    const startedOn = dateKey(med.createdAt ?? new Date())
    const cells = days.map((date) => {
      // Days before the medication existed are not misses — they are blanks.
      if (date < startedOn) return { date, status: 'before' }

      const dose = byKey.get(key(String(med._id), date))
      if (!dose || !dose.takenAt) {
        return { date, status: date === today ? 'pending' : 'missed' }
      }
      return {
        date,
        status: 'taken',
        takenAt: dose.takenAt,
        takenMinutes: minutesOfDay(dose.takenAt),
      }
    })

    const scheduled = cells.filter((c) => c.status !== 'before' && c.status !== 'pending')
    const taken = cells.filter((c) => c.status === 'taken')
    const samples = taken.map((c) => c.takenMinutes)

    return {
      medicationId: med._id,
      name: med.name,
      scheduledTime: med.scheduledTime,
      scheduledMinutes: minutesOfDay(med.scheduledTime),
      cells,
      takenCount: taken.length,
      scheduledCount: scheduled.length,
      adherence: scheduled.length ? Math.round((taken.length / scheduled.length) * 100) : null,
      suggestion: buildSuggestion(med, samples),
    }
  })

  res.json({ days, rows })
})

/**
 * The core of the product: compare when the dose is actually taken with when
 * the reminder fires, and propose moving the reminder — never the person.
 */
function buildSuggestion(med, samples) {
  if (samples.length < MIN_SAMPLES_FOR_SUGGESTION) return null

  const actual = medianMinutes(samples)
  const scheduled = minutesOfDay(med.scheduledTime)
  const drift = actual - scheduled
  if (Math.abs(drift) < MIN_DRIFT_MINUTES) return null

  return {
    suggestedTime: formatHHMM(actual),
    currentTime: med.scheduledTime,
    driftMinutes: drift,
    basedOn: samples.length,
  }
}

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: err.message })
})

const port = Number(process.env.PORT) || 3000
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`)
})
