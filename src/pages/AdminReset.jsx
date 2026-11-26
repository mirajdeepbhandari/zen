import { useState } from 'react'
import Logo from '../components/Logo.jsx'
import { resetPassword } from '../api/careers.js'

// Page behind the link in the reset email: /admin/reset?token=...
export default function AdminReset() {
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    const { password, again } = Object.fromEntries(new FormData(e.currentTarget))
    if (password !== again) return setError('The two passwords do not match.')
    const result = await resetPassword(new URLSearchParams(location.search).get('token') || '', password)
    if (result.ok) setDone(true)
    else setError(result.message)
  }

  return (
    <div className="admin-page">
      <Logo />
      {done ? (
        <div className="form admin-login" role="status">
          <h3>Password changed.</h3>
          <a className="btn btn-primary" href="/admin">Go to login</a>
        </div>
      ) : (
        <form className="form admin-login" onSubmit={submit}>
          <h3>Choose a new password</h3>
          <label>New password (at least 10 characters)<input name="password" type="password" minLength={10} autoComplete="new-password" required /></label>
          <label>Type it again<input name="again" type="password" minLength={10} autoComplete="new-password" required /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="btn btn-primary btn-lg" type="submit">Change password</button>
        </form>
      )}
    </div>
  )
}
