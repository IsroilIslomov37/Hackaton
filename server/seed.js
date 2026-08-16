import { getDb, closeDb } from './db.js'
import { lastNDates, minutesOfDay } from './time.js'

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
    name: 'Магний B6',
    note: '1 таблетка после еды',
    scheduledTime: '08:00',
    // Offsets in minutes from the scheduled time, oldest day first.
    offsets: [95, 110, 85, 105, 100, 90, 100],
  },
  {
    name: 'Витамин D',
    note: '2000 МЕ',
    scheduledTime: '09:00',
    offsets: [4, -2, 6, 1, -3, 5, 2],
  },
  {
    name: 'Железо',
    note: 'не совмещать с кофе',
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

  console.log(`\nWeek: ${days[0]} … ${today}`)
  console.log('Done. Open the app and go to "Неделя".')
} catch (err) {
  console.error('SEED FAILED:', err.name, '-', err.message)
  process.exitCode = 1
} finally {
  await closeDb()
}
