import { getDb, closeDb } from './db.js'
import { lastNDates, minutesOfDay } from './time.js'
import { sleepDuration } from './rules.js'

/**
 * Builds the seventh day of a believable week, because that is what the demo
 * has to show. Each medication carries a different story:
 *
 *   Магний B6  — taken faithfully, but always ~100 min late. This is what
 *                triggers the reminder-shift suggestion.
 *   Витамин D  — on time, unbroken. The "nothing to fix here" case.
 *   Железо     — mostly kept, one real miss, so the grid is not all green.
 */
const PLAN = [
  {
    name: 'Magniy B6',
    note: 'ovqatdan keyin 1 tabletka',
    scheduledTime: '08:00',
    // Offsets in minutes from the scheduled time, oldest day first.
    offsets: [95, 110, 85, 105, 100, 90, 100],
  },
  {
    name: 'Vitamin D',
    note: '2000 XB',
    scheduledTime: '09:00',
    offsets: [4, -2, 6, 1, -3, 5, 2],
  },
  {
    name: 'Temir',
    note: 'qahva bilan birga emas',
    scheduledTime: '21:00',
    offsets: [12, 8, null, 15, 6, 10, null],
  },
]

const days = lastNDates(7)
const today = days[days.length - 1]

function doseTimestamp(date, scheduledTime, offsetMinutes) {
  const [y, m, d] = date.split('-').map(Number)
  const at = new Date(y, m - 1, d, 0, 0, 0, 0)
  at.setMinutes(minutesOfDay(scheduledTime) + offsetMinutes)
  return at
}

try {
  const db = await getDb()

  await db.collection('medications').deleteMany({})
  await db.collection('doses').deleteMany({})

  const createdAt = new Date()
  createdAt.setDate(createdAt.getDate() - 7)

  for (const med of PLAN) {
    const { insertedId } = await db.collection('medications').insertOne({
      name: med.name,
      note: med.note,
      scheduledTime: med.scheduledTime,
      active: true,
      createdAt,
    })

    const doses = days.map((date, i) => {
      const offset = med.offsets[i]

      // Today stays open on purpose — the demo needs a button left to press.
      if (date === today) {
        return {
          medicationId: insertedId,
          date,
          scheduledTime: med.scheduledTime,
          takenAt: null,
          status: 'pending',
        }
      }
      if (offset === null) {
        return {
          medicationId: insertedId,
          date,
          scheduledTime: med.scheduledTime,
          takenAt: null,
          status: 'missed',
        }
      }
      return {
        medicationId: insertedId,
        date,
        scheduledTime: med.scheduledTime,
        takenAt: doseTimestamp(date, med.scheduledTime, offset),
        status: 'taken',
      }
    })

    await db.collection('doses').insertMany(doses)
    console.log(`seeded ${med.name} (${doses.length} doses)`)
  }

  // A week of sleep that improves without being perfect: two short nights
  // early on, then the schedule settles. A flawless week would make the
  // insight engine look like it is agreeing with itself.
  await db.collection('sleepLogs').deleteMany({})
  await db.collection('coinLedger').deleteMany({})
  await db.collection('wallet').deleteMany({})
  await db.collection('billing').deleteMany({})

  const NIGHTS = [
    { bedtime: '01:10', wakeTime: '07:00' }, // 5h50 — short
    { bedtime: '00:40', wakeTime: '07:05' }, // 6h25 — short
    { bedtime: '23:50', wakeTime: '07:10' }, // 7h20 — on target
    { bedtime: '23:35', wakeTime: '07:00' }, // 7h25
    { bedtime: '23:20', wakeTime: '07:15' }, // 7h55
    { bedtime: '23:30', wakeTime: '07:20' }, // 7h50
    { bedtime: '23:15', wakeTime: '07:05' }, // 7h50
  ]

  await db.collection('sleepLogs').insertMany(
    days.slice(0, NIGHTS.length).map((date, i) => ({
      date,
      bedtime: NIGHTS[i].bedtime,
      wakeTime: NIGHTS[i].wakeTime,
      durationMinutes: sleepDuration(NIGHTS[i].bedtime, NIGHTS[i].wakeTime),
      createdAt: new Date(),
    })),
  )

  // Balance consistent with the seeded week: enough for a theme, not for
  // everything, so the shop has a real choice in it.
  await db.collection('wallet').insertOne({ _id: 'wallet', coins: 340, owned: [] })
  await db
    .collection('billing')
    .insertOne({ _id: 'billing', plan: 'trial', trialStartedAt: new Date() })

  console.log(`seeded 7 nights of sleep, wallet 340 coins, trial started`)
  console.log(`\nWeek: ${days[0]} … ${today}`)
  console.log('Done. Open the app.')
} catch (err) {
  console.error('SEED FAILED:', err.name, '-', err.message)
  process.exitCode = 1
} finally {
  await closeDb()
}
