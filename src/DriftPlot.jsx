import { useT } from './i18n'

const W = 640
const H = 138
const PAD_L = 14
const PAD_R = 14
const AXIS_Y = 100

function formatHHMM(minutes) {
  const t = ((Math.round(minutes) % 1440) + 1440) % 1440
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(Math.floor(t / 60))}:${pad(t % 60)}`
}

function minutesFrom(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/**
 * One dot per day on a time-of-day axis, against the planned time. The whole
 * argument of the product is visible here: the dots sit to one side of the
 * plan line, consistently, so it is the plan that should move.
 */
export default function DriftPlot({ row }) {
  const t = useT()
  const taken = row.cells.filter((c) => c.status === 'taken')
  if (taken.length < 2) return null

  const values = taken.map((c) => c.takenMinutes)
  const marks = [...values, row.scheduledMinutes]
  const lo = Math.min(...marks) - 25
  const hi = Math.max(...marks) + 25
  const x = (m) => PAD_L + ((m - lo) / (hi - lo)) * (W - PAD_L - PAD_R)

  const planX = x(row.scheduledMinutes)
  const suggestedX = row.suggestion ? x(minutesFrom(row.suggestion.suggestedTime)) : null

  return (
    <figure className="drift">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel(row, taken)}>
        <line className="drift-axis" x1={PAD_L} y1={AXIS_Y} x2={W - PAD_R} y2={AXIS_Y} />

        {suggestedX !== null && (
          <g>
            <rect
              className="drift-band"
              x={Math.min(planX, suggestedX)}
              y={30}
              width={Math.abs(suggestedX - planX)}
              height={AXIS_Y - 30}
              rx="4"
            />
            <line className="drift-suggested" x1={suggestedX} y1={30} x2={suggestedX} y2={AXIS_Y} />
            <text className="drift-label drift-label-suggested" x={suggestedX} y={21}>
              {t('week.suggested', { time: row.suggestion.suggestedTime })}
            </text>
          </g>
        )}

        <line className="drift-plan" x1={planX} y1={30} x2={planX} y2={AXIS_Y} />
        <text className="drift-label" x={planX} y={21}>
          {t('week.plan', { time: row.scheduledTime })}
        </text>

        {taken.map((cell) => (
          <circle key={cell.date} className="drift-dot" cx={x(cell.takenMinutes)} cy={AXIS_Y - 24} r={7}>
            <title>
              {cell.date} — {formatHHMM(cell.takenMinutes)}
            </title>
          </circle>
        ))}

        <text className="drift-tick" x={PAD_L} y={AXIS_Y + 19}>
          {formatHHMM(lo)}
        </text>
        <text className="drift-tick drift-tick-end" x={W - PAD_R} y={AXIS_Y + 19}>
          {formatHHMM(hi)}
        </text>
      </svg>
      <figcaption>{t('week.caption', { n: taken.length })}</figcaption>
    </figure>
  )
}

function ariaLabel(row, taken) {
  return `${row.name}: ${row.scheduledTime} — ${taken.map((c) => formatHHMM(c.takenMinutes)).join(', ')}`
}
