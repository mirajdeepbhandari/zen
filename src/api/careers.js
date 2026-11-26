// Calls to our backend (backend/main.py) for the careers page and the admin dashboard.
// Every call returns { ok, status, data, message }; `message` is words for the user when it failed.

const TOKEN_KEY = 'forthzen_admin_token'
export const adminToken = {
  get: () => { try { return sessionStorage.getItem(TOKEN_KEY) || '' } catch { return '' } },
  set: (value) => { try { value ? sessionStorage.setItem(TOKEN_KEY, value) : sessionStorage.removeItem(TOKEN_KEY) } catch { /* private mode */ } },
}

async function call(path, { method = 'GET', body, headers = {}, raw } = {}) {
  const init = { method, headers: { ...headers } }
  if (body instanceof FormData) init.body = body
  else if (body) { init.body = JSON.stringify(body); init.headers['Content-Type'] = 'application/json' }
  let reply
  try {
    reply = await fetch(path, init)
  } catch {
    return { ok: false, status: 0, data: null, message: 'We could not reach our server. Please check your internet connection and try again.' }
  }
  if (reply.ok) return { ok: true, status: reply.status, data: raw ? await reply.blob() : await reply.json().catch(() => null), message: '' }
  const detail = (await reply.json().catch(() => ({}))).detail
  let message = 'Something went wrong. Please try again.'
  if (typeof detail === 'string') message = detail
  else if (Array.isArray(detail)) message = `Please check what you entered for: ${[...new Set(detail.map((p) => p.loc?.at(-1)).filter(Boolean))].join(', ')}.`
  return { ok: false, status: reply.status, data: null, message }
}

// A date the backend sent (seconds since 1970) as words, e.g. "Nov 26, 2026".
export const day = (seconds) => new Date(seconds * 1000).toLocaleDateString('en', { year: 'numeric', month: 'short', day: 'numeric' })

// ---- public ----
export const getJobs = () => call('/api/careers')
export const requestCode = (jobId, email, token) => call(`/api/careers/${jobId}/code`, { method: 'POST', body: { email }, headers: { 'X-Form-Token': token } })
export const applyToJob = (jobId, formData, token) => call(`/api/careers/${jobId}/apply`, { method: 'POST', body: formData, headers: { 'X-Form-Token': token } })

// ---- admin ----
export const login = (email, password) => call('/api/admin/login', { method: 'POST', body: { email, password } })
export const forgotPassword = (email) => call('/api/admin/forgot', { method: 'POST', body: { email } })
export const resetPassword = (token, password) => call('/api/admin/reset', { method: 'POST', body: { token, password } })
export const admin = (path, options = {}) => call(`/api/admin${path}`, { ...options, headers: { Authorization: `Bearer ${adminToken.get()}` } })
