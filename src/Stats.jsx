import { useT } from './i18n'

const W = 620
const H = 190
const PAD = { l: 34, r: 14, t: 14, b: 30 }

/**
 * Two lines over eight weeks. This chart is deliberately labelled as a model
 * everywhere it appears: the platform has no cohort yet, so presenting these
 * curves as measured outcomes would be inventing evidence.
 */
function ProjectionChart({ projection }) {
  const t = useT()
  const all = projection.series.flatMap((s) => s.points)
  const lo = Math.floor(Math.min(...all) - 0.5)
  const hi = Math.ceil(Math.max(...all) + 0.5)

  const x = (i) => PAD.l + (i / (projection.weeks.length - 1)) * (W - PAD.l - PAD.r)
  const y = (v) => PAD.t + (1 - (v - lo) / (hi - lo)) * (H - PAD.t - PAD.b)

  const path = (points) => points.map((p, i) => `${i ? 'L' : 'M'} ${x(i)} ${y(p)}`).join(' ')
  const withApp = projection.series.find((s) => s.id === 'withApp')
  const without = projection.series.find((s) => s.id === 'without')

  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t('stats.projectionTitle')}>
        {[lo, (lo + hi) / 2, hi].map((v) => (
          <g key={v}>
            <line className="gridline" x1={PAD.l} y1={y(v)} x2={W - PAD.r} y2={y(v)} />
            <text className="axis-tick" x={PAD.l - 8} y={y(v) + 4}>
              {v}
            </text>
          </g>
        ))}

        <path className="line line-2" d={path(without.points)} />
        <path className="line line-1" d={path(withApp.points)} />

        {withApp.points.map((p, i) => (
          <circle key={i} className="pt pt-1" cx={x(i)} cy={y(p)} r="4" />
        ))}
        {without.points.map((p, i) => (
          <circle key={i} className="pt pt-2" cx={x(i)} cy={y(p)} r="4" />
        ))}

        {projection.weeks.map((wk, i) =>
          i % 2 === 0 ? (
            <text key={wk} className="axis-tick" x={x(i)} y={H - 8} textAnchor="middle">
              {wk}
            </text>
          ) : null,
        )}
      </svg>

      <ul className="legend">
        <li>
          <span className="swatch sw-1" aria-hidden="true" />
          {t('stats.withApp')}
        </li>
        <li>
          <span className="swatch sw-2" aria-hidden="true" />
          {t('stats.without')}
        </li>
      </ul>
      <figcaption>{t('stats.unit')}</figcaption>
    </figure>
  )
}

export default function StatsView({ data }) {
  const t = useT()
  if (!data) return <p className="muted pad">{t('common.loading')}</p>

  return (
    <>
      <section className="panel">
        <h2>{t('stats.publishedTitle')}</h2>
        <p className="lede">{t('stats.publishedNote')}</p>

        <ul className="figures">
          {data.published.map((f) => {
            // The server ships the number and its attribution; the wording
            // around it is translated, so a figure never appears in English
            // inside an Uzbek page.
            const local = t(`stats.figures.${f.id}`)
            return (
              <li key={f.id}>
                <span className="fig-val">
                  {f.value}
                  <span className="fig-unit">{f.unit}</span>
                </span>
                <p className="fig-note">{local?.note ?? f.note}</p>
                <p className="fig-src">
                  {t('stats.source')}: {f.source} · {t('stats.scope')}: {local?.scope ?? f.scope}
                </p>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="panel">
        <h2>{t('stats.projectionTitle')}</h2>
        <p className="model-tag">{t('stats.projectionNote')}</p>
        <ProjectionChart projection={data.projection} />
        <p className="notice">{t('stats.projectionDisclaimer')}</p>
        <p className="hint">{t('stats.projectionAssumption')}</p>
      </section>

      <section className="panel">
        <h2>{t('stats.yourTitle')}</h2>
        {data.you.enoughData ? (
          <div className="kpis">
            <div className="kpi">
              <span className="kpi-val">{data.you.nightsRecorded}</span>
              <span className="kpi-label">{t('stats.yourNights')}</span>
            </div>
            <div className="kpi is-accent">
              <span className="kpi-val">{data.you.onTargetNights}</span>
              <span className="kpi-label">{t('stats.yourOnTarget')}</span>
            </div>
            <div className="kpi">
              <span className="kpi-val">
                {Math.floor(data.you.averageMinutes / 60)}:
                {String(data.you.averageMinutes % 60).padStart(2, '0')}
              </span>
              <span className="kpi-label">{t('stats.yourAvg')}</span>
            </div>
          </div>
        ) : (
          <p className="empty">{t('stats.notEnough')}</p>
        )}
      </section>
    </>
  )
}
