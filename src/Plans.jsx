import { api } from './api'
import { useT } from './i18n'

export default function PlansView({ billing, busy, run }) {
  const t = useT()
  if (!billing) return <p className="muted pad">{t('common.loading')}</p>

  const p = billing.pricing
  const selected = billing.selectedPlan

  return (
    <>
      <section className={billing.trialExpired ? 'panel' : 'panel panel-accent'}>
        <span className="pill pill-accent">
          {billing.trialExpired
            ? t('plus.trialOver')
            : t('plus.trialActive', { n: billing.trialDaysLeft })}
        </span>
        <h2>{t('plus.title')}</h2>
        <p className="lede">{t('plus.lede')}</p>
      </section>

      <section className="panel">
        <div className="plans">
          <article className="plan">
            <h3>{t('plus.freeTitle')}</h3>
            <p className="plan-price">$0</p>
            <ul className="plan-list">
              {t('plus.free').map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </article>

          <article className="plan is-featured">
            <h3>{t('plus.monthly')}</h3>
            <p className="plan-price">{t('plus.perMonth', { n: p.monthlyUsd })}</p>
            <ul className="plan-list">
              {t('plus.paid').map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <button
              type="button"
              className={selected === 'monthly' ? 'ghost sm' : 'primary sm'}
              disabled={busy}
              onClick={() => run(() => api.selectPlan('monthly'))}
            >
              {selected === 'monthly' ? t('plus.selected') : t('plus.choose')}
            </button>
          </article>

          <article className="plan is-best">
            <span className="badge">{t('plus.save', { n: p.yearlySavingUsd })}</span>
            <h3>{t('plus.yearly')}</h3>
            <p className="plan-price">
              {t('plus.perYear', { n: p.yearlyUsd })}
              <s className="plan-was">{t('plus.insteadOf', { n: p.yearlyListUsd })}</s>
            </p>
            <ul className="plan-list">
              {t('plus.paid').map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <button
              type="button"
              className={selected === 'yearly' ? 'ghost sm' : 'primary sm'}
              disabled={busy}
              onClick={() => run(() => api.selectPlan('yearly'))}
            >
              {selected === 'yearly' ? t('plus.selected') : t('plus.choose')}
            </button>
          </article>
        </div>

        <p className="notice">{t('plus.note')}</p>
      </section>
    </>
  )
}
