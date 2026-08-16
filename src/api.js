async function request(path, options) {
  const res = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error || `Запрос не прошёл (${res.status})`)
  }
  return res.status === 204 ? null : res.json()
}

export const api = {
  today: () => request('/today'),
  week: () => request('/week'),
  addMed: (med) => request('/meds', { method: 'POST', body: JSON.stringify(med) }),
  removeMed: (id) => request(`/meds/${id}`, { method: 'DELETE' }),
  shiftMed: (id, scheduledTime) =>
    request(`/meds/${id}`, { method: 'PATCH', body: JSON.stringify({ scheduledTime }) }),
  take: (doseId) => request(`/doses/${doseId}/take`, { method: 'POST', body: '{}' }),
  undo: (doseId) => request(`/doses/${doseId}/undo`, { method: 'POST', body: '{}' }),
}
