import { useState } from 'react'
import { login, forgotPassword, adminToken } from '../api/careers.js'

// Admin login, with "Forgot password" (the backend emails a reset link to the admin address).
export default function AdminLogin({ onLogin }) {
  const [forgot, setForgot] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const { email, password } = Object.fromEntries(new FormData(e.currentTarget))
    setBusy(true); setError(''); setNotice('')
    if (forgot) {
      const result = await forgotPassword(email)
      if (result.ok) setNotice('If that is the admin email, a reset link is on its way. It works for 30 minutes.')
      else setError(result.message)
    } else {
      const result = await login(email, password)
      if (result.ok) { adminToken.set(result.data.token); onLogin() }
      else setError(result.message)
    }
    setBusy(false)
  }

  return (
    <form className="form admin-login" onSubmit={submit}>
      <h3>{forgot ? 'Reset admin password' : 'Admin login'}</h3>
      <label>
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      {!forgot && (
        <label>
          Password
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
      )}
      {notice && <p className="form-note" role="status">{notice}</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-primary btn-lg" type="submit" disabled={busy}>
        {forgot ? 'Email me a reset link' : 'Log in'}
      </button>
      <button className="text-link link-button" type="button" onClick={() => { setForgot(!forgot); setError(''); setNotice('') }}>
        {forgot ? 'Back to login' : 'Forgot password?'}
      </button>
    </form>
  )
}
