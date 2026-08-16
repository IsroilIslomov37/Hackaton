import { Router } from 'express'
import { getDb } from './db.js'
import { lastNDates } from './time.js'
import { isOnTarget } from './rules.js'

export const statsRouter = Router()

/**
 * Published figures, each carried with its own attribution so the UI can never
 * show a number without saying where it came from. These describe sleep
 * shortfall in general populations — they are NOT measurements of this
 * product's users, and nothing here is presented as a personal health finding.
 */
const PUBLISHED = [
  {
    id: 'adults-short-sleep',
    value: 33,
    unit: '%',
    source: 'CDC (BRFSS)',
    scope: 'US adults',
    note: 'roughly one in three adults report sleeping less than 7 hours',
  },
  {
    id: 'recommended-hours',
    value: '7–9',
    unit: 'h',
    source: 'AASM / Sleep Research Society',
    scope: 'adults 18–60',
    note: 'consensus recommendation for nightly sleep duration',
  },
  {
    id: 'teen-short-sleep',
    value: 70,
    unit: '%',
    source: 'CDC (YRBS)',
    scope: 'US high-school students',
    note: 'report sleeping less than the recommended amount on school nights',
  },
]

/**
 * A modelled comparison for the demo. It is generated from an explicit
 * assumption, not from observed users — the platform has none yet — and the
 * response says so in a field the UI is required to render.
 */
const PROJECTION = {
  kind: 'projection',
  disclaimer:
    'Modelled illustration, not measured outcomes. Vaqtida has no user cohort yet; ' +
    'these curves show the assumption we intend to test, not a result we have observed.',
  assumption:
    'Assumes daily logging plus a nudge toward a consistent bedtime moves an average ' +
    'user from 4 to 6 on-target nights per week over eight weeks.',
  weeks: [1, 2, 3, 4, 5, 6, 7, 8],
  series: [
    { id: 'withApp', points: [4.0, 4.3, 4.7, 5.0, 5.3, 5.6, 5.8, 6.0] },
    { id: 'without', points: [4.0, 4.0, 3.9, 4.1, 4.0, 3.9, 4.0, 4.0] },
  ],
  unit: 'on-target nights per week',
}

statsRouter.get('/stats', async (_req, res) => {
  const db = await getDb()

  // Whatever this installation has actually recorded. Honest and usually small.
  const days = lastNDates(30)
  const logs = await db
    .collection('sleepLogs')
    .find({ date: { $in: days } })
    .toArray()

  const onTarget = logs.filter((l) => isOnTarget(l.durationMinutes)).length
  const avgMinutes = logs.length
    ? Math.round(logs.reduce((s, l) => s + l.durationMinutes, 0) / logs.length)
    : null

  res.json({
    published: PUBLISHED,
    projection: PROJECTION,
    you: {
      nightsRecorded: logs.length,
      onTargetNights: onTarget,
      averageMinutes: avgMinutes,
      windowDays: 30,
      // Below this, a percentage would be noise dressed up as a finding.
      enoughData: logs.length >= 5,
    },
  })
})
