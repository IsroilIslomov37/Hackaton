import { useCallback, useEffect, useState } from 'react'
import { api } from './api'
import DriftPlot from './DriftPlot'
import { LANGUAGES, LangContext, DEFAULT_LANG, useT, useLang, dict } from './i18n'
import SleepView from './Sleep'
import ShopView from './Shop'
import StatsView from './Stats'
import PlansView from './Plans'
import WaterCard, { DoctorPanel } from './Water'
import './App.css'

const TABS = ['today', 'sleep', 'week', 'shop', 'stats', 'care', 'plus', 'why', 'data']

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || DEFAULT_LANG)

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
    document.title = `${dict[lang].appName} — ${dict[lang].tagline}`
  }, [lang])

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <Shell />
    </LangContext.Provider>
  )
}

function Shell() {
  const t = useT()
  const [tab, setTab] = useState('today')
  const [data, setData] = useState({})
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  const reload = useCallback(async () => {
    try {
      const [today, week, settings, sleep, water, shop, wallet, stats, billing] =
        await Promise.all([
          api.today(),
          api.week(),
          api.settings(),
          api.sleep(),
          api.water(),
          api.shop(),
          api.wallet(),
          api.stats(),
          api.billing(),
        ])
      setData({ today, week, settings, sleep, water, shop, wallet, stats, billing })
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }, [])

  useEffect(() => {
    reload()
  }, [reload])

  async function run(fn) {
    setBusy(true)
    try {
      await fn()
      await reload()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="app">
      <header className="masthead">
        <div className="masthead-inner">
          <div className="brand">
            <Logo />
            <div className="brand-text">
              <span className="brand-name">{t('appName')}</span>
              <span className="brand-tag">{t('tagline')}</span>
            </div>
          </div>
          <LangSwitch />
        </div>
        <nav className="tabs" aria-label={t('nav.today')}>
          {TABS.map((id) => (
            <button
              key={id}
              type="button"
              className={tab === id ? 'tab is-active' : 'tab'}
              aria-current={tab === id ? 'page' : undefined}
              onClick={() => setTab(id)}
            >
              {t(`nav.${id}`)}
            </button>
          ))}
        </nav>
      </header>

      {error && (
        <p className="banner banner-error" role="alert">
          {error}
        </p>
      )}

      <main>
        {tab === 'today' && (
          <>
            <Hero onStart={() => setTab('sleep')} onWhy={() => setTab('why')} />
            <WaterCard data={data.water} busy={busy} run={run} />
            <TodayView data={data.today} busy={busy} run={run} />
          </>
        )}
        {tab === 'sleep' && <SleepView data={data.sleep} busy={busy} run={run} />}
        {tab === 'week' && <WeekView data={data.week} busy={busy} run={run} />}
        {tab === 'shop' && (
          <ShopView shop={data.shop} wallet={data.wallet} busy={busy} run={run} error={error} />
        )}
        {tab === 'stats' && <StatsView data={data.stats} />}
        {tab === 'care' && (
          <>
            <FamilyView settings={data.settings} today={data.today} busy={busy} run={run} />
            <DoctorPanel />
          </>
        )}
        {tab === 'plus' && <PlansView billing={data.billing} busy={busy} run={run} />}
        {tab === 'why' && <WhyView />}
        {tab === 'data' && <DataView />}
      </main>

      <footer className="foot">
        <span>{t('appName')}</span>
        <span className="dot-sep" aria-hidden="true">
          ·
        </span>
        <span>{t('data.dontTitle')}</span>
      </footer>
    </div>
  )
}

function Logo() {
  return (
    <svg className="logo" viewBox="0 0 40 40" role="presentation" aria-hidden="true">
      <rect width="40" height="40" rx="11" className="logo-bg" />
      <circle cx="20" cy="20" r="11" className="logo-ring" />
      <path d="M20 13.5 V20 l4.5 2.8" className="logo-hand" />
    </svg>
  )
}

function LangSwitch() {
  const { lang, setLang } = useLang()
  return (
    <div className="lang" role="group" aria-label="Language">
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          type="button"
          className={lang === l.code ? 'lang-btn is-active' : 'lang-btn'}
          aria-pressed={lang === l.code}
          title={l.label}
          onClick={() => setLang(l.code)}
        >
          {l.short}
        </button>
      ))}
    </div>
  )
}

/* -------------------------------------------------------------------- hero */

function Hero({ onStart, onWhy }) {
  const t = useT()
  return (
    <section className="hero">
      <span className="pill">{t('hero.badge')}</span>
      <h1>{t('hero.title')}</h1>
      <p className="hero-body">{t('hero.body')}</p>
      <div className="hero-actions">
        <button type="button" className="primary lg" onClick={onStart}>
          {t('hero.cta')}
        </button>
        <button type="button" className="ghost lg" onClick={onWhy}>
          {t('hero.ctaSecondary')}
        </button>
      </div>
      <ul className="hero-stats">
        {['stat1', 'stat2', 'stat3'].map((k) => (
          <li key={k}>
            <CheckIcon />
            {t(`hero.${k}`)}
          </li>
        ))}
      </ul>
    </section>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" className="ic" aria-hidden="true">
      <path d="M3 8.5 6.2 11.5 13 4.5" />
    </svg>
  )
}

/* ------------------------------------------------------------------- today */

function ProgressRing({ done, total }) {
  const r = 26
  const c = 2 * Math.PI * r
  const pct = total ? done / total : 0
  return (
    <svg className="ring" viewBox="0 0 64 64" role="img" aria-label={`${done}/${total}`}>
      <circle className="ring-track" cx="32" cy="32" r={r} />
      {pct > 0 && (
        <circle
          className="ring-fill"
          cx="32"
          cy="32"
          r={r}
          strokeDasharray={`${c * pct} ${c}`}
          transform="rotate(-90 32 32)"
        />
      )}
      <text className="ring-text" x="32" y="37">
        {done}/{total}
      </text>
    </svg>
  )
}

function timeOf(value) {
  const d = new Date(value)
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`
}

function TodayView({ data, busy, run }) {
  const t = useT()
  if (!data) return <p className="muted pad">{t('common.loading')}</p>

  const done = data.items.filter((i) => i.status === 'taken')
  const pending = data.items.filter((i) => i.status !== 'taken')

  return (
    <>
      <section className="panel">
        <div className="today-head">
          <ProgressRing done={done.length} total={data.items.length} />
          <div>
            <h2>{t('today.title')}</h2>
            <p className="muted">
              {t('today.progress', { done: done.length, total: data.items.length })}
            </p>
            <p className={data.streak > 0 ? 'streak' : 'streak is-zero'}>
              {data.streak > 0 ? t('today.streak', { n: data.streak }) : t('today.streakNone')}
            </p>
          </div>
        </div>

        {data.items.length === 0 && <p className="empty">{t('today.empty')}</p>}

        <ul className="dose-list">
          {[...pending, ...done].map((item) => (
            <li key={item.medicationId} className={item.status === 'taken' ? 'dose is-done' : 'dose'}>
              <div className="dose-time">{item.scheduledTime}</div>
              <div className="dose-body">
                <span className="dose-name">{item.name}</span>
                {item.note && <span className="dose-note">{item.note}</span>}
              </div>
              {item.status === 'taken' ? (
                <div className="dose-action">
                  <span className="taken-at">
                    <span className="status-dot is-taken" aria-hidden="true" />
                    {t('today.takenAt', { time: timeOf(item.takenAt) })}
                  </span>
                  <button
                    type="button"
                    className="link-button"
                    disabled={busy}
                    onClick={() => run(() => api.undo(item.doseId))}
                  >
                    {t('today.undo')}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="primary"
                  disabled={busy}
                  onClick={() => run(() => api.take(item.doseId))}
                >
                  {t('today.take')}
                </button>
              )}
            </li>
          ))}
        </ul>

        {data.items.length > 0 && pending.length === 0 && (
          <p className="all-done">
            <CheckIcon />
            {t('today.allDone')}
          </p>
        )}
      </section>

      <AddMedForm busy={busy} run={run} />

      {data.items.length > 0 && (
        <section className="panel">
          <h2>{t('today.yourMeds')}</h2>
          <ul className="med-list">
            {data.items.map((item) => (
              <li key={item.medicationId}>
                <span>
                  {item.name} <span className="muted">— {item.scheduledTime}</span>
                </span>
                <button
                  type="button"
                  className="link-button"
                  disabled={busy}
                  onClick={() => run(() => api.removeMed(item.medicationId))}
                >
                  {t('today.remove')}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

function AddMedForm({ busy, run }) {
  const t = useT()
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const [scheduledTime, setScheduledTime] = useState('08:00')

  function submit(event) {
    event.preventDefault()
    if (!name.trim()) return
    run(async () => {
      await api.addMed({ name, note, scheduledTime })
      setName('')
      setNote('')
    })
  }

  return (
    <section className="panel">
      <h2>{t('add.title')}</h2>
      <form className="add-form" onSubmit={submit}>
        <label>
          <span>{t('add.name')}</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('add.namePlaceholder')}
            maxLength={60}
          />
        </label>
        <label>
          <span>{t('add.time')}</span>
          <input type="time" value={scheduledTime} onChange={(e) => setScheduledTime(e.target.value)} />
        </label>
        <label className="wide">
          <span>{t('add.note')}</span>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t('add.notePlaceholder')}
            maxLength={80}
          />
        </label>
        <button type="submit" className="primary" disabled={busy || !name.trim()}>
          {t('add.submit')}
        </button>
      </form>
      <p className="hint">{t('add.hint')}</p>
    </section>
  )
}

/* -------------------------------------------------------------------- week */

const STATUS_CLASS = { taken: 'is-taken', missed: 'is-missed', pending: 'is-pending', before: 'is-before' }
const STATUS_GLYPH = { taken: '✓', missed: '✕', pending: '·', before: '' }

function WeekView({ data, busy, run }) {
  const t = useT()
  const { lang } = useLang()
  if (!data) return <p className="muted pad">{t('common.loading')}</p>
  if (data.rows.length === 0) {
    return (
      <section className="panel">
        <h2>{t('week.title')}</h2>
        <p className="empty">{t('week.empty')}</p>
      </section>
    )
  }

  const weekdays = dict[lang].weekdays
  const dayLabel = (key) => {
    const [y, m, d] = key.split('-').map(Number)
    return weekdays[new Date(y, m - 1, d).getDay()]
  }

  return (
    <>
      {data.rows
        .filter((r) => r.suggestion)
        .map((row) => (
          <section className="panel panel-accent" key={row.medicationId}>
            <span className="pill pill-accent">{t('week.suggestTitle')}</span>
            <p className="lede lede-lg">
              {t('week.suggestBody', {
                name: row.name,
                suggested: row.suggestion.suggestedTime,
                current: row.suggestion.currentTime,
                n: row.suggestion.basedOn,
              })}
            </p>
            <DriftPlot row={row} />
            <div className="actions">
              <button
                type="button"
                className="primary"
                disabled={busy}
                onClick={() => run(() => api.shiftMed(row.medicationId, row.suggestion.suggestedTime))}
              >
                {t('week.suggestAction', { time: row.suggestion.suggestedTime })}
              </button>
              <span className="muted">{t('week.suggestNote')}</span>
            </div>
          </section>
        ))}

      <section className="panel">
        <div className="panel-head">
          <h2>{t('week.title')}</h2>
          <ul className="legend">
            {['taken', 'missed', 'pending'].map((k) => (
              <li key={k}>
                <span className={`status-dot ${STATUS_CLASS[k]}`} aria-hidden="true" />
                {t(`week.legend.${k}`)}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid-scroll">
          <table className="week-grid">
            <caption className="sr-only">{t('week.tableCaption')}</caption>
            <thead>
              <tr>
                <th scope="col">{t('week.med')}</th>
                {data.days.map((d) => (
                  <th scope="col" key={d}>
                    <span className="day-name">{dayLabel(d)}</span>
                    <span className="day-num">{Number(d.slice(-2))}</span>
                  </th>
                ))}
                <th scope="col" className="col-score">
                  {t('week.total')}
                </th>
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row) => (
                <tr key={row.medicationId}>
                  <th scope="row">
                    <span className="row-name">{row.name}</span>
                    <span className="row-time">{row.scheduledTime}</span>
                  </th>
                  {row.cells.map((cell) => (
                    <td key={cell.date} className={`cell ${STATUS_CLASS[cell.status]}`}>
                      <span className="cell-glyph" aria-hidden="true">
                        {STATUS_GLYPH[cell.status]}
                      </span>
                      <span className="sr-only">{t(`week.legend.${cell.status}`) ?? ''}</span>
                      {cell.status === 'taken' && (
                        <span className="cell-time">{timeOf(cell.takenAt)}</span>
                      )}
                    </td>
                  ))}
                  <td className="col-score">
                    {row.adherence === null ? (
                      <span className="muted">—</span>
                    ) : (
                      <>
                        <strong>{row.takenCount}</strong>
                        <span className="muted">/{row.scheduledCount}</span>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}

/* ------------------------------------------------------------------ family */

function FamilyView({ settings, today, busy, run }) {
  const t = useT()
  const [draft, setDraft] = useState(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (settings) setDraft(settings)
  }, [settings])

  if (!draft) return <p className="muted pad">{t('common.loading')}</p>

  const firstPending = today?.items.find((i) => i.status !== 'taken')
  const name = draft.caregiverName.trim() || t('family.namePlaceholder')

  function save() {
    run(async () => {
      await api.saveSettings(draft)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    })
  }

  return (
    <section className="panel">
      <h2>{t('family.title')}</h2>
      <p className="lede">{t('family.lede')}</p>

      <label className="switch">
        <input
          type="checkbox"
          checked={draft.enabled}
          onChange={(e) => setDraft({ ...draft, enabled: e.target.checked })}
        />
        <span>{t('family.enable')}</span>
      </label>

      <div className="family-form">
        <label>
          <span>{t('family.nameLabel')}</span>
          <input
            value={draft.caregiverName}
            placeholder={t('family.namePlaceholder')}
            maxLength={60}
            onChange={(e) => setDraft({ ...draft, caregiverName: e.target.value })}
          />
        </label>
        <label>
          <span>{t('family.delayLabel')}</span>
          <select
            value={draft.notifyAfterMinutes}
            onChange={(e) => setDraft({ ...draft, notifyAfterMinutes: Number(e.target.value) })}
          >
            {[30, 60, 120, 180].map((n) => (
              <option key={n} value={n}>
                {t('family.minutes', { n })}
              </option>
            ))}
          </select>
        </label>
      </div>

      <h3>{t('family.previewTitle')}</h3>
      <p className="sms-to">{t('family.previewTo', { name })}</p>
      <div className={draft.enabled ? 'sms' : 'sms is-off'}>
        <div className="sms-from">{t('appName')}</div>
        <p className="sms-body">
          {t('family.previewBody', { time: firstPending?.scheduledTime ?? '08:00' })}
        </p>
      </div>
      <p className="hint">{draft.enabled ? t('family.previewNote') : t('family.off')}</p>

      <div className="actions">
        <button type="button" className="primary" disabled={busy} onClick={save}>
          {saved ? t('family.saved') : t('family.save')}
        </button>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------- why */

function WhyView() {
  const t = useT()
  const points = t('why.points')
  const rows = t('why.rows')

  return (
    <>
      <section className="panel">
        <h2>{t('why.title')}</h2>
        <p className="lede">{t('why.lede')}</p>
        <div className="why-grid">
          {points.map((p, i) => (
            <article className="why-card" key={p.title}>
              <span className="why-num">{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>{t('why.tableTitle')}</h2>
        <div className="grid-scroll">
          <table className="compare">
            <thead>
              <tr>
                <th scope="col" />
                <th scope="col" className="col-us">
                  {t('why.colUs')}
                </th>
                <th scope="col">{t('why.colThem')}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{r[0]}</th>
                  <td className="col-us">
                    <CheckIcon />
                    {r[1]}
                  </td>
                  <td className="muted">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="hint">{t('why.honest')}</p>
      </section>
    </>
  )
}

/* -------------------------------------------------------------------- data */

function DataView() {
  const t = useT()
  const items = t('data.items')
  const dont = t('data.dont')

  return (
    <section className="panel">
      <h2>{t('data.title')}</h2>
      <p className="lede">{t('data.lede')}</p>

      <dl className="data-list">
        {items.map((it) => (
          <div key={it.t}>
            <dt>{it.t}</dt>
            <dd>{it.d}</dd>
          </div>
        ))}
      </dl>

      <h3>{t('data.dontTitle')}</h3>
      <ul className="dont-list">
        {dont.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>

      <p className="hint">{t('data.hint')}</p>
    </section>
  )
}
