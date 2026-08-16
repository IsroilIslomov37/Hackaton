import { api } from './api'
import { useT } from './i18n'

export default function ShopView({ shop, wallet, busy, run, error }) {
  const t = useT()
  if (!shop) return <p className="muted pad">{t('common.loading')}</p>

  return (
    <>
      <section className="panel panel-accent">
        <div className="balance">
          <span className="coin coin-lg" aria-hidden="true" />
          <div>
            <span className="balance-val">{shop.coins}</span>
            <span className="balance-label">{t('shop.coins')}</span>
          </div>
        </div>
        <p className="lede">{t('shop.lede')}</p>
      </section>

      <section className="panel">
        <h2>{t('shop.title')}</h2>
        {error && (
          <p className="banner banner-error" role="alert">
            {error}
          </p>
        )}

        <ul className="shop-grid">
          {shop.items.map((item) => {
            const short = item.cost - shop.coins
            const affordable = short <= 0
            const meta = t(`shop.items.${item.id}`)

            return (
              <li key={item.id} className={item.owned ? 'shop-card is-owned' : 'shop-card'}>
                <div className="shop-head">
                  <strong>{meta?.t ?? item.id}</strong>
                  <span className="price">
                    <span className="coin" aria-hidden="true" />
                    {item.cost}
                  </span>
                </div>
                <p>{meta?.d ?? ''}</p>

                {item.owned ? (
                  <span className="owned-tag">{t('shop.owned')}</span>
                ) : (
                  <button
                    type="button"
                    className={affordable ? 'primary sm' : 'ghost sm'}
                    disabled={busy || !affordable}
                    onClick={() => run(() => api.buy(item.id))}
                  >
                    {affordable ? t('shop.buy') : t('shop.need', { n: short })}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      </section>

      <section className="panel">
        <h2>{t('shop.ledgerTitle')}</h2>
        {!wallet?.ledger?.length ? (
          <p className="empty">{t('shop.empty')}</p>
        ) : (
          <ul className="ledger">
            {wallet.ledger.map((row, i) => (
              <li key={`${row.reason}-${row.date}-${i}`}>
                <span className="ledger-reason">
                  {row.reason === 'purchase'
                    ? (t(`shop.items.${row.itemId}`)?.t ?? t('sleep.awards.purchase'))
                    : t(`sleep.awards.${row.reason}`)}
                </span>
                <span className="ledger-date">{row.date}</span>
                <span className={row.amount < 0 ? 'ledger-amt is-neg' : 'ledger-amt'}>
                  {row.amount > 0 ? '+' : ''}
                  {row.amount}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
