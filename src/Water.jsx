import { api } from './api'
import { useT } from './i18n'

/**
 * The 3-second action: one tap adds a preset amount. No form, no confirm.
 * Anything that slows this down defeats the point of tracking hydration.
 */
export default function WaterCard({ data, busy, run }) {
  const t = useT()
  if (!data) return null

  const done = data.remainingMl === 0
  const last = data.logs[data.logs.length - 1]

  return (
    <section className="panel">
      <div className="water-head">
        <Gauge percent={data.percent} />
        <div>
          <h2>{t('water.title')}</h2>
          <p className="muted">{t('water.progress', { total: data.totalMl, goal: data.goalMl })}</p>
          <p className={done ? 'streak' : 'streak is-zero'}>
            {done ? t('water.done') : t('water.remaining', { n: data.remainingMl })}
          </p>
        </div>
      </div>

      <div className="water-steps">
        {data.steps.map((ml) => (
          <button
            key={ml}
            type="button"
            className="step"
            disabled={busy}
            onClick={() => run(() => api.addWater(ml))}
          >
            +{ml}
            <span className="step-unit">ml</span>
          </button>
        ))}
      </div>

      {last && (
        <button
          type="button"
          className="link-button"
          disabled={busy}
          onClick={() => run(() => api.removeWater(last._id))}
        >
          {t('water.undo')}
        </button>
      )}
    </section>
  )
}

function Gauge({ percent }) {
  const r = 26
  const c = 2 * Math.PI * r
  return (
    <svg className="ring" viewBox="0 0 64 64" role="img" aria-label={`${percent}%`}>
      <circle className="ring-track" cx="32" cy="32" r={r} />
      {percent > 0 && (
        <circle
          className="ring-fill is-water"
          cx="32"
          cy="32"
          r={r}
          strokeDasharray={`${(c * percent) / 100} ${c}`}
          transform="rotate(-90 32 32)"
        />
      )}
      <text className="ring-text" x="32" y="37">
        {percent}%
      </text>
    </svg>
  )
}

export function DoctorPanel() {
  const t = useT()
  return (
    <section className="panel">
      <div className="panel-head">
        <h2>{t('care.doctorTitle')}</h2>
        <span className="pill pill-soon">{t('care.doctorSoon')}</span>
      </div>
      <p className="lede">{t('care.doctorLede')}</p>
      <p className="notice">{t('care.doctorBody')}</p>
      <button type="button" className="ghost sm" disabled>
        {t('care.doctorCta')}
      </button>
      <p className="hint">{t('care.doctorNote')}</p>
    </section>
  )
}
