import { useEffect, useState } from 'react'
import Icon from '../components/Icon.jsx'
import Logo from '../components/Logo.jsx'
import AdminLogin from '../components/AdminLogin.jsx'
import AdminOverview from '../components/AdminOverview.jsx'
import AdminJobs from '../components/AdminJobs.jsx'
import AdminApplicants from '../components/AdminApplicants.jsx'
import { admin, adminToken } from '../api/careers.js'

// [id, label, icon, line under the page title]
const tabs = [
  ['overview', 'Overview', 'grid', 'A summary of your jobs and the people who applied.'],
  ['jobs', 'Jobs', 'briefcase', 'Post, edit and close the positions shown on the careers page.'],
  ['applicants', 'Applicants', 'users', 'Everyone who applied. Each CV arrives in the careers mailbox.'],
]

// Admin dashboard at /admin. Nothing is shown until the backend has accepted the saved login
// (GET /api/admin/me); every admin call is checked again by the backend, so this screen is a
// convenience, not the lock. `user` is null while checking, '' when logged out, else the admin email.
export default function Admin() {
  const [user, setUser] = useState(null)
  const [tab, setTab] = useState('overview')
  const [jobs, setJobs] = useState([])
  const [people, setPeople] = useState([])
  const [error, setError] = useState('')

  const logout = () => { adminToken.set(''); setUser('') }
  // Run an admin call; a 401 means the login ran out, so go back to the login screen.
  const run = async (path, options) => {
    const result = await admin(path, options)
    if (result.status === 401) logout()
    setError(result.ok ? '' : result.message)
    return result
  }
  const load = async () => {
    const j = await run('/jobs')
    if (!j.ok) return
    setJobs(j.data)
    const p = await run('/applications')
    if (p.ok) setPeople(p.data)
  }
  const check = async () => {
    if (!adminToken.get()) return setUser('')
    const result = await admin('/me')
    setUser(result.ok ? result.data.email : '')
    if (result.ok) load()
  }
  useEffect(() => { check() }, [])

  if (!user) {
    return (
      <div className="admin-page">
        <Logo />
        {user === null ? <p className="jobs-empty">Checking your login…</p> : <AdminLogin onLogin={check} />}
      </div>
    )
  }

  const [, title, , about] = tabs.find(([id]) => id === tab)
  const waiting = people.filter((p) => !p.done).length
  const shared = { jobs, people, run, reload: load, go: setTab }

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <Logo />
        <nav aria-label="Admin">
          {tabs.map(([id, label, icon]) => (
            <button key={id} aria-current={tab === id} onClick={() => setTab(id)}>
              <Icon name={icon} />{label}
              {id === 'applicants' && waiting > 0 && <span className="pill" title="Not reviewed yet">{waiting}</span>}
            </button>
          ))}
        </nav>
        <div className="admin-me">
          <span className="avatar" aria-hidden="true">{user[0].toUpperCase()}</span>
          <span className="admin-user" title={user}>{user}</span>
          <button className="mini" onClick={logout}><Icon name="logout" />Log out</button>
        </div>
      </aside>
      <div>
        <header className="admin-top">
          <div>
            <h1>{title}</h1>
            <p>{about}</p>
          </div>
          <a className="mini" href="/careers" target="_blank" rel="noreferrer">View careers page<Icon name="arrow" /></a>
        </header>
        <div className="admin-body">
          {error && <p className="form-error" role="alert">{error}</p>}
          {tab === 'overview' && <AdminOverview {...shared} />}
          {tab === 'jobs' && <AdminJobs {...shared} />}
          {tab === 'applicants' && <AdminApplicants {...shared} />}
        </div>
      </div>
    </div>
  )
}
