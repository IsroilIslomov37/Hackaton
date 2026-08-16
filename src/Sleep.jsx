import { useState } from 'react'
import { api } from './api'
import { useT, useLang, dict } from './i18n'

// A fixed viewBox width keeps the bars at roughly their intended size once
// the SVG is stretched to the panel; deriving the width from the bar count
// instead made a 7-bar week scale up to nearly double.
const W = 620
const H = 160
const SLOT = W / 7
const BAR_W = Math.round(SLOT * 0.46)

function hhmm(minutes) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${h}:${String(m).padStart(2, '0')}`
}

function weekdayIndex(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number)
  return new Date(y, m - 1, d).getDay()
}

/**
 * Nightly duration against the 7–9h band. The band is drawn as a shaded
 * region rather than a single goal line, because "enough sleep" is a range
 * and a single line would invite chasing a number.
 */
function SleepChart({ data }) {
  const t = useT()
  const { lang } = useLang()
  const weekdays = dict[lang].weekdays

  const maxMinutes = Math.max(10 * 60, ...data.nights.map((n) => n.durationMinutes ?? 0))
  const y = (min) => H - (min / maxMinutes) * H

  const bandTop = y(data.target.max)
  const bandBottom = y(data.target.min)

  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} ${H + 30}`} role="img" aria-label={t('sleep.nights')}>
        <rect
          className="band"
          x="0"
          y={bandTop}
          width={W}
          height={bandBottom - bandTop}
          rx="3"
        />
        <line className="band-edge" x1="0" y1={bandBottom} x2={W} y2={bandBottom} />

        {data.nights.map((night, i) => {
          const x = i * SLOT + (SLOT - BAR_W) / 2
          const label = weekdays[weekdayIndex(night.date)]

          if (night.durationMinutes === null) {
            return (
              <g key={night.date}>
                <rect className="bar is-empty" x={x} y={H - 6} width={BAR_W} height="6" rx="3" />
                <text className="bar-day" x={x + BAR_W / 2} y={H + 20}>
                  {label}
                </text>
              </g>
            )
          }

          const top = y(night.durationMinutes)
          return (
            <g key={night.date}>
              <rect
                className={night.onTarget ? 'bar is-ok' : 'bar is-off'}
                x={x}
                y={top}
                width={BAR_W}
                height={H - top}
                rx="4"
              >
                <title>
                  {night.date} — {night.hours}h {night.mins}m
                </title>
              </rect>
              <text className="bar-val" x={x + BAR_W / 2} y={top - 6}>
                {night.hours}.{Math.round((night.mins / 60) * 10)}
              </text>
              <text className="bar-day" x={x + BAR_W / 2} y={H + 20}>
                {label}
              </text>
            </g>
          )
        })}
      </svg>
      <figcaption>{t('sleep.target')}</figcaption>
    </figure>
  )
}

export default function SleepView({ data, busy, run }) {
  const t = useT()
  const [bedtime, setBedtime] = useState('23:30')
  const [wakeTime, setWakeTime] = useState('07:00')
  const [flash, setFlash] = useState(null)

  if (!data) return <p className="muted pad">{t('common.loading')}</p>

  function submit(event) {
    event.preventDefault()
    run(async () => {
      const res = await api.logSleep({ bedtime, wakeTime })
      if (res.earned > 0) {
        setFlash({ earned: res.earned, awards: res.awards })
        setTimeout(() => setFlash(null), 5000)
      }
    })
  }

  return (
    <>
      <section className="panel">
        <h2>{t('sleep.title')}</h2>
        <p className="lede">{t('sleep.lede')}</p>

        <div className="kpis">
          <Kpi label={t('sleep.avg')} value={data.averageMinutes ? hhmm(data.averageMinutes) : '—'} />
          <Kpi label={t('sleep.onTarget')} value={`${data.onTargetCount}/${data.recordedCount}`} />
          <Kpi label={t('sleep.streak')} value={t('sleep.streakDays', { n: data.streak })} accent />
          <Kpi label={t('sleep.typicalBedtime')} value={data.typicalBedtime ?? '—'} />
        </div>

        {data.recordedCount === 0 ? (
          <p className="empty">{t('sleep.noData')}</p>
        ) : (
          <SleepChart data={data} />
        )}
      </section>

      <section className="panel">
        <h2>{t('sleep.logTitle')}</h2>
        <form className="add-form" onSubmit={submit}>
          <label>
            <span>{t('sleep.bedtime')}</span>
            <input type="time" value={bedtime} onChange={(e) => setBedtime(e.target.value)} />
          </label>
          <label>
            <span>{t('sleep.wakeTime')}</span>
            <input type="time" value={wakeTime} onChange={(e) => setWakeTime(e.target.value)} />
          </label>
          <button type="submit" className="primary" disabled={busy}>
            {t('sleep.save')}
          </button>
        </form>

        {flash && (
          <div className="reward" role="status">
            <strong>{t('sleep.earned', { n: flash.earned })}</strong>
            <ul>
              {flash.awards.map((a) => (
                <li key={a.reason}>
                  <span className="coin" aria-hidden="true" />
                  {t(`sleep.awards.${a.reason}`)} +{a.amount}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <HabitsPanel />
    </>
  )
}

function Kpi({ label, value, accent }) {
  return (
    <div className={accent ? 'kpi is-accent' : 'kpi'}>
      <span className="kpi-val">{value}</span>
      <span className="kpi-label">{label}</span>
    </div>
  )
}

export function HabitsPanel() {
  const t = useT()
  const items = t('habits.items')

  return (
    <section className="panel">
      <h2>{t('habits.title')}</h2>
      <p className="lede">{t('habits.lede')}</p>

      <ol className="habits">
        {items.map((it, i) => (
          <li key={it.t}>
            <span className="habit-num">{i + 1}</span>
            <div>
              <strong>{it.t}</strong>
              <p>{it.d}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="notice">{t('habits.disclaimer')}</p>
    </section>
  )
}
