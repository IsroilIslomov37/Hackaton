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

const TABS = ['today', 'sleep', 'week', 'shop', 'stats', 'plus', 'why', 'settings']
const THEMES = ['system', 'light', 'dark']

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || DEFAULT_LANG)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'system')

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
    document.title = `${dict[lang].appName} — ${dict[lang].tagline}`
  }, [lang])

  useEffect(() => {
    localStorage.setItem('theme', theme)
    // "system" means stamp nothing and let prefers-color-scheme decide.
    if (theme === 'system') document.documentElement.removeAttribute('data-theme')
    else document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <LangContext.Provider value={{ lang, setLang, theme, setTheme }}>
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
      <Header tab={tab} setTab={setTab} />
      {error && (
        <p className="banner banner-error" role="alert">
          {error}
        </p>
      )}
      <Main tab={tab} setTab={setTab} data={data} busy={busy} run={run} error={error} />
      <Footer setTab={setTab} />
    </div>
  )
}

function Header({ tab, setTab }) {
  const t = useT()
  return (
    <header className="masthead">
      <div className="masthead-inner">
        <div className="brand">
          <Logo />
          <div className="brand-text">
            <span className="brand-name">{t('appName')}</span>
            <span className="brand-tag">{t('tagline')}</span>
          </div>
        </div>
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
  )
}

function Main({ tab, setTab, data, busy, run, error }) {
  return (
    <main>
      {tab === 'today' && (
        <>
          <Hero onStart={() => setTab('sleep')} onWhy={() => setTab('why')} />
          
          <TodayView data={data.today} busy={busy} run={run} />
        </>
      )}
      {tab === 'sleep' && <SleepView data={data.sleep} busy={busy} run={run} />}
      {tab === 'week' && <WeekView data={data.week} busy={busy} run={run} />}
      {tab === 'shop' && (
        <ShopView shop={data.shop} wallet={data.wallet} busy={busy} run={run} error={error} />
      )}
      {tab === 'stats' && <StatsView data={data.stats} />}

      {tab === 'plus' && <PlansView billing={data.billing} busy={busy} run={run} />}
      {tab === 'why' && <WhyView />}
      {tab === 'settings' && <SettingsView busy={busy} run={run} />}
    </main>
  )
}

function Footer({ setTab }) {
  const t = useT()
  return (
    <footer className="foot">
      <div className="foot-brand">
        <Logo />
        <div>
          <strong>{t('appName')}</strong>
          <span>{t('tagline')}</span>
        </div>
      </div>
      <nav className="foot-links" aria-label={t('nav.settings')}>
        <button type="button" className="foot-link" onClick={() => setTab('why')}>
          {t('nav.why')}
        </button>
        <button type="button" className="foot-link" onClick={() => setTab('settings')}>
          {t('data.title')}
        </button>
        <button type="button" className="foot-link" onClick={() => setTab('plus')}>
          {t('plus.title')}
        </button>
      </nav>
      <p className="foot-note">{t('habits.disclaimer')}</p>
    </footer>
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
  const naturalItems = t('natural.items') || []
  
  return (
    <>
      <section className="panel">
        <div className="today-head">
          <div>
            <h2>{t('today.title')}</h2>
            <p className="muted">{t('today.progress')}</p>
            <p className={data.streak > 0 ? 'streak' : 'streak is-zero'}>
              {data.streak > 0 ? t('today.streak', { n: data.streak }) : t('today.streakNone')}
            </p>
          </div>
        </div>
        {data.logged ? (
          <p className="all-done">
            <CheckIcon />
            {t('today.allDone')}
          </p>
        ) : (
          <p className="empty">{t('today.empty')}</p>
        )}
      </section>

      <section className="panel">
        <h2>{t('natural.title')}</h2>
        <ul className="habits">
          {naturalItems.map((it, i) => (
            <li key={i}>
              <span className="habit-num" style={{ background: 'var(--color-primary)', color: 'white' }}>{i + 1}</span>
              <div>
                <strong>{it.t}</strong>
                <p>{it.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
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
              <th scope="col" className="col-score">{t('week.total')}</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row) => (
              <tr key={row.id}>
                <th scope="row">
                  <span className="row-name">{row.name}</span>
                </th>
                {row.cells.map((cell) => (
                  <td key={cell.date} className={`cell ${STATUS_CLASS[cell.status]}`}>
                    <span className="cell-glyph" aria-hidden="true">
                      {STATUS_GLYPH[cell.status]}
                    </span>
                    <span className="sr-only">{t(`week.legend.${cell.status}`) ?? ''}</span>
                  </td>
                ))}
                <td className="col-score">
                  <strong>{row.adherence}%</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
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

  const firstPending = !today?.logged;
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
          {t('family.previewBody', { time: "Uxlamadi" })}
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



function SettingsView({ busy, run }) {
  const t = useT()
  const { lang, setLang, theme, setTheme } = useLang()
  const [flash, setFlash] = useState(null)
  
  const [draft, setDraft] = useState({ age: 30 })

  useEffect(() => {
    setDraft(api.settings())
  }, [])

  function say(msg) {
    setFlash(msg)
    setTimeout(() => setFlash(null), 2000)
  }

  function download() {
    const blob = new Blob([api.exportJson()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'vaqtida-data.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  function saveAge() {
    run(async () => {
      await api.saveSettings({ ...draft, age: Number(draft.age) || 30 })
      say(t('family.saved'))
    })
  }

  return (
    <>
      <section className="panel">
        <h2>{t('add.name')}</h2>
        <div className="family-form" style={{ marginBottom: '16px' }}>
          <label>
            <span>{t('add.name')} (Yosh)</span>
            <input
              type="number"
              value={draft.age || ''}
              placeholder={t('add.namePlaceholder')}
              onChange={(e) => setDraft({ ...draft, age: e.target.value })}
            />
          </label>
          <button type="button" className="primary sm" disabled={busy} onClick={saveAge} style={{ marginTop: '8px' }}>
            {t('family.save')}
          </button>
        </div>
      </section>

      <section className="panel">
        <h2>{t('settings.themeTitle')}</h2>
        <p className="lede">{t('settings.themeNote')}</p>
        <div className="seg" role="group" aria-label={t('settings.themeTitle')}>
          {THEMES.map((id) => (
            <button
              key={id}
              type="button"
              className={theme === id ? 'seg-btn is-active' : 'seg-btn'}
              aria-pressed={theme === id}
              onClick={() => setTheme(id)}
            >
              <ThemeIcon id={id} />
              {t(`settings.themes.${id}`)}
            </button>
          ))}
        </div>

        <h3>{t('settings.langTitle')}</h3>
        <div className="seg" role="group" aria-label={t('settings.langTitle')}>
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              className={lang === l.code ? 'seg-btn is-active' : 'seg-btn'}
              aria-pressed={lang === l.code}
              onClick={() => setLang(l.code)}
            >
              {l.label}
            </button>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>{t('settings.dataTitle')}</h2>
        <p className="lede">{t('settings.dataNote')}</p>
        <div className="actions">
          <button type="button" className="ghost sm" onClick={download}>
            {t('settings.export')}
          </button>
          <button
            type="button"
            className="ghost sm"
            disabled={busy}
            onClick={() => run(async () => {
              api.reset()
              say(t('settings.restored'))
            })}
          >
            {t('settings.reset')}
          </button>
          <button
            type="button"
            className="ghost sm danger"
            disabled={busy}
            onClick={() => {
              if (!window.confirm(t('settings.clearConfirm'))) return
              run(async () => {
                api.clear()
                say(t('settings.cleared'))
              })
            }}
          >
            {t('settings.clear')}
          </button>
          {flash && <span className="muted">{flash}</span>}
        </div>
      </section>

      <DataView />
    </>
  )
}

function ThemeIcon({ id }) {
  const paths = {
    system: 'M3 5h14v9H3z M7 17h6',
    light: 'M10 4v1 M10 15v1 M4 10H3 M17 10h-1 M5.6 5.6l.7.7 M13.7 13.7l.7.7 M14.4 5.6l-.7.7 M6.3 13.7l-.7.7',
    dark: 'M15.5 11.5A6 6 0 0 1 8.5 4.5a6 6 0 1 0 7 7z',
  }
  return (
    <svg viewBox="0 0 20 20" className="seg-ic" aria-hidden="true">
      {id === 'light' && <circle cx="10" cy="10" r="3.4" />}
      <path d={paths[id]} />
    </svg>
  )
}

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
