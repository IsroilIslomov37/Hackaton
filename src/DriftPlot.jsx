const W = 640
const H = 132
const PAD_L = 12
const PAD_R = 12
const AXIS_Y = 96

function formatHHMM(minutes) {
  const t = ((Math.round(minutes) % 1440) + 1440) % 1440
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(Math.floor(t / 60))}:${pad(t % 60)}`
}

/**
 * One dot per day, placed on a time-of-day axis, against the planned time.
 * The whole argument of the app is visible here: the dots sit to one side of
 * the plan line, consistently, so the plan is what should move.
 */
export default function DriftPlot({ row }) {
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
              y={28}
              width={Math.abs(suggestedX - planX)}
              height={AXIS_Y - 28}
            />
            <line className="drift-suggested" x1={suggestedX} y1={28} x2={suggestedX} y2={AXIS_Y} />
            <text className="drift-label drift-label-suggested" x={suggestedX} y={20}>
              предлагаем {row.suggestion.suggestedTime}
            </text>
          </g>
        )}

        <line className="drift-plan" x1={planX} y1={28} x2={planX} y2={AXIS_Y} />
        <text className="drift-label" x={planX} y={20}>
          план {row.scheduledTime}
        </text>

        {taken.map((cell) => (
          <circle
            key={cell.date}
            className="drift-dot"
            cx={x(cell.takenMinutes)}
            cy={AXIS_Y - 22}
            r={6}
          >
            <title>
              {cell.date}: принято в {formatHHMM(cell.takenMinutes)}
            </title>
          </circle>
        ))}

        <text className="drift-tick" x={PAD_L} y={AXIS_Y + 18}>
          {formatHHMM(lo)}
        </text>
        <text className="drift-tick drift-tick-end" x={W - PAD_R} y={AXIS_Y + 18}>
          {formatHHMM(hi)}
        </text>
      </svg>
      <figcaption>
        Каждая точка — один день. {taken.length} из последних 7.
      </figcaption>
    </figure>
  )
}

function minutesFrom(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

function ariaLabel(row, taken) {
  const times = taken.map((c) => formatHHMM(c.takenMinutes)).join(', ')
  return `${row.name}: план ${row.scheduledTime}. Фактическое время приёма: ${times}.`
}
