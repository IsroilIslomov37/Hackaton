async function request(path, options) {
  const res = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error || `Request failed (${res.status})`)
  }
  return res.status === 204 ? null : res.json()
}

export const api = {
  today: () => request('/today'),
  week: () => request('/week'),
  settings: () => request('/settings'),
  saveSettings: (patch) =>
    request('/settings', { method: 'PATCH', body: JSON.stringify(patch) }),
  addMed: (med) => request('/meds', { method: 'POST', body: JSON.stringify(med) }),
  removeMed: (id) => request(`/meds/${id}`, { method: 'DELETE' }),
  shiftMed: (id, scheduledTime) =>
    request(`/meds/${id}`, { method: 'PATCH', body: JSON.stringify({ scheduledTime }) }),
  take: (doseId) => request(`/doses/${doseId}/take`, { method: 'POST', body: '{}' }),
  undo: (doseId) => request(`/doses/${doseId}/undo`, { method: 'POST', body: '{}' }),

  sleep: () => request('/sleep'),
  logSleep: (night) => request('/sleep', { method: 'POST', body: JSON.stringify(night) }),

  water: () => request('/water'),
  addWater: (amountMl) =>
    request('/water', {
      method: 'POST',
      body: JSON.stringify({ amountMl, idempotencyKey: crypto.randomUUID() }),
    }),
  removeWater: (id) => request(`/water/${id}`, { method: 'DELETE' }),

  shop: () => request('/shop'),
  buy: (itemId) => request('/shop/buy', { method: 'POST', body: JSON.stringify({ itemId }) }),
  wallet: () => request('/wallet'),

  stats: () => request('/stats'),
  billing: () => request('/billing'),
  selectPlan: (plan) =>
    request('/billing/select', { method: 'POST', body: JSON.stringify({ plan }) }),
}
