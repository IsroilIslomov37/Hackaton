import { useCallback, useEffect, useState } from 'react'
import { api } from './api'
import DriftPlot from './DriftPlot'
import './App.css'

const WEEKDAYS = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб']

const STATUS = {
  taken: { glyph: '✓', label: 'принято', className: 'is-taken' },
  missed: { glyph: '✕', label: 'пропущено', className: 'is-missed' },
  pending: { glyph: '·', label: 'сегодня', className: 'is-pending' },
  before: { glyph: '', label: 'ещё не добавлено', className: 'is-before' },
}

function dayLabel(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number)
  return WEEKDAYS[new Date(y, m - 1, d).getDay()]
}

function timeOf(value) {
  const d = new Date(value)
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export default function App() {
  const [tab, setTab] = useState('today')
  const [today, setToday] = useState(null)
  const [week, setWeek] = useState(null)
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  const reload = useCallback(async () => {
    try {
      const [t, w] = await Promise.all([api.today(), api.week()])
      setToday(t)
      setWeek(w)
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
        <div className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <div>
            <h1>Вовремя</h1>
            <p>Напоминание, которое подстраивается под вас</p>
          </div>
        </div>
        <nav className="tabs" aria-label="Разделы">
          {[
            ['today', 'Сегодня'],
            ['week', 'Неделя'],
            ['data', 'Данные'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={tab === id ? 'tab is-active' : 'tab'}
              aria-current={tab === id ? 'page' : undefined}
              onClick={() => setTab(id)}
            >
              {label}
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
          <TodayView data={today} busy={busy} run={run} />
        )}
        {tab === 'week' && <WeekView data={week} busy={busy} run={run} />}
        {tab === 'data' && <DataView />}
      </main>
    </div>
  )
}

/* ------------------------------------------------------------------ today */

function TodayView({ data, busy, run }) {
  if (!data) return <p className="muted">Загружаем…</p>

  const pending = data.items.filter((i) => i.status !== 'taken')
  const done = data.items.filter((i) => i.status === 'taken')

  return (
    <>
      <section className="panel">
        <div className="panel-head">
          <h2>Сегодня</h2>
          <p className="muted">
            {done.length} из {data.items.length} принято
          </p>
        </div>

        {data.items.length === 0 && (
          <p className="empty">
            Пока пусто. Добавьте первый препарат — этого хватит, чтобы начать.
          </p>
        )}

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
                    принято в {timeOf(item.takenAt)}
                  </span>
                  <button
                    type="button"
                    className="link-button"
                    disabled={busy}
                    onClick={() => run(() => api.undo(item.doseId))}
                  >
                    отменить
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="primary"
                  disabled={busy}
                  onClick={() => run(() => api.take(item.doseId))}
                >
                  Принял
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>

      <AddMedForm busy={busy} run={run} />

      {data.items.length > 0 && (
        <section className="panel">
          <h2>Ваши препараты</h2>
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
                  убрать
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
      <h2>Добавить препарат</h2>
      <form className="add-form" onSubmit={submit}>
        <label>
          <span>Название</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Магний B6"
            maxLength={60}
          />
        </label>
        <label>
          <span>Время</span>
          <input type="time" value={scheduledTime} onChange={(e) => setScheduledTime(e.target.value)} />
        </label>
        <label className="wide">
          <span>Заметка — необязательно</span>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="после еды"
            maxLength={80}
          />
        </label>
        <button type="submit" className="primary" disabled={busy || !name.trim()}>
          Добавить
        </button>
      </form>
      <p className="hint">
        Название придумываете вы. Можно написать «утренние» — приложению этого достаточно.
      </p>
    </section>
  )
}

/* ------------------------------------------------------------------- week */

function WeekView({ data, busy, run }) {
  if (!data) return <p className="muted">Загружаем…</p>
  if (data.rows.length === 0) {
    return (
      <section className="panel">
        <h2>Неделя</h2>
        <p className="empty">Добавьте препарат — через несколько дней здесь появится картина.</p>
      </section>
    )
  }

  const suggestions = data.rows.filter((r) => r.suggestion)

  return (
    <>
      {suggestions.map((row) => (
        <section className="panel panel-accent" key={row.medicationId}>
          <h2>Сдвинуть напоминание?</h2>
          <p className="lede">
            «{row.name}» вы принимаете примерно в{' '}
            <strong>{row.suggestion.suggestedTime}</strong>, а напоминание приходит в{' '}
            {row.suggestion.currentTime}. Это видно по {row.suggestion.basedOn} приёмам.
          </p>

          <DriftPlot row={row} />

          <div className="actions">
            <button
              type="button"
              className="primary"
              disabled={busy}
              onClick={() => run(() => api.shiftMed(row.medicationId, row.suggestion.suggestedTime))}
            >
              Перенести на {row.suggestion.suggestedTime}
            </button>
            <span className="muted">Решаете вы — приложение только показывает.</span>
          </div>
        </section>
      ))}

      <section className="panel">
        <div className="panel-head">
          <h2>Неделя</h2>
          <Legend />
        </div>

        <div className="grid-scroll">
          <table className="week-grid">
            <caption className="sr-only">
              Приём препаратов за последние 7 дней
            </caption>
            <thead>
              <tr>
                <th scope="col">Препарат</th>
                {data.days.map((d) => (
                  <th scope="col" key={d}>
                    <span className="day-name">{dayLabel(d)}</span>
                    <span className="day-num">{Number(d.slice(-2))}</span>
                  </th>
                ))}
                <th scope="col" className="col-score">
                  Итог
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
                  {row.cells.map((cell) => {
                    const meta = STATUS[cell.status]
                    return (
                      <td key={cell.date} className={`cell ${meta.className}`}>
                        <span className="cell-glyph" aria-hidden="true">
                          {meta.glyph}
                        </span>
                        <span className="sr-only">{meta.label}</span>
                        {cell.status === 'taken' && (
                          <span className="cell-time">{timeOf(cell.takenAt)}</span>
                        )}
                      </td>
                    )
                  })}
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

function Legend() {
  return (
    <ul className="legend">
      {['taken', 'missed', 'pending'].map((key) => (
        <li key={key}>
          <span className={`status-dot ${STATUS[key].className}`} aria-hidden="true" />
          {STATUS[key].label}
        </li>
      ))}
    </ul>
  )
}

/* ------------------------------------------------------------------- data */

function DataView() {
  return (
    <section className="panel">
      <h2>Что мы храним</h2>
      <p className="lede">
        Данные о здоровье — вещь деликатная, поэтому список короткий и полный.
      </p>

      <dl className="data-list">
        <div>
          <dt>Название, которое вы ввели</dt>
          <dd>
            Ровно та строка, что вы написали. Мы не сверяем её со справочниками и не
            выясняем, от чего это лекарство.
          </dd>
        </div>
        <div>
          <dt>Время напоминания и время нажатия «Принял»</dt>
          <dd>Только это и позволяет заметить, что план разошёлся с жизнью.</dd>
        </div>
      </dl>

      <h3>Чего мы не храним и не делаем</h3>
      <ul className="dont-list">
        <li>Не спрашиваем диагноз, симптомы, возраст и пол</li>
        <li>Не ставим диагнозов и не советуем дозировки — это к врачу</li>
        <li>Не подключаем аналитику и не передаём данные третьим лицам</li>
        <li>Не требуем регистрации: нет почты, нет телефона</li>
      </ul>

      <p className="hint">
        Название препарата само по себе способно рассказать о человеке больше, чем
        он готов сообщить. Поэтому поле свободное: «утренние» работает не хуже.
      </p>
    </section>
  )
}
