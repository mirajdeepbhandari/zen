import { useState } from 'react'
import Icon from './Icon.jsx'
import { day } from '../api/careers.js'

// Admin: the people who applied. The CV arrives by email. Mark as done, or delete the applicant.
export default function AdminApplicants({ people, run, reload }) {
  const [search, setSearch] = useState('')
  const [job, setJob] = useState('')
  const [status, setStatus] = useState('')
  const [newest, setNewest] = useState(true)

  const toggle = async (person) => { if ((await run(`/applications/${person.id}`, { method: 'PATCH', body: { done: !person.done } })).ok) reload() }
  const remove = async (person) => {
    if (!confirm(`Delete ${person.name}'s application?`)) return
    if ((await run(`/applications/${person.id}`, { method: 'DELETE' })).ok) reload()
  }

  const titles = [...new Set(people.map((p) => p.job_title))]
  const words = search.trim().toLowerCase()
  const shown = people
    .filter((p) => (!job || p.job_title === job) && (!status || (status === 'done') === !!p.done))
    .filter((p) => `${p.name} ${p.email} ${p.phone}`.toLowerCase().includes(words))
    .toSorted((a, b) => (newest ? b.created_at - a.created_at : a.created_at - b.created_at))

  return (
    <>
      <div className="admin-head">
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, email or phone" aria-label="Search applicants" />
        <select value={job} onChange={(e) => setJob(e.target.value)} aria-label="Filter by job">
          <option value="">All jobs</option>
          {titles.map((t) => <option key={t}>{t}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
          <option value="">Any status</option>
          <option value="new">New</option>
          <option value="done">Done</option>
        </select>
        <button className="mini" onClick={() => setNewest(!newest)}>Date: {newest ? 'newest first' : 'oldest first'}</button>
      </div>

      {shown.length === 0 ? (
        <div className="empty">
          <span className="icon-box"><Icon name="users" /></span>
          <h3>{people.length ? 'No applicant matches' : 'No applicants yet'}</h3>
          <p>{people.length ? 'Try a different search or filter.' : 'When someone applies on the careers page, they appear here and the CV is emailed to you.'}</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Applicant</th><th>Phone</th><th>Job</th><th>Applied</th><th>Status</th><th /></tr></thead>
            <tbody>
              {shown.map((p) => (
                <tr key={p.id} className={p.done ? 'is-done' : ''}>
                  <td data-label="Applicant">
                    <span className="cell-who">
                      <span className="avatar" aria-hidden="true">{p.name[0].toUpperCase()}</span>
                      <span className="who"><strong>{p.name}</strong><a className="text-link" href={`mailto:${p.email}`}>{p.email}</a></span>
                    </span>
                  </td>
                  <td data-label="Phone"><a href={`tel:${p.phone.replace(/[^+\d]/g, '')}`}>{p.phone}</a></td>
                  <td data-label="Job">{p.job_title}</td>
                  <td data-label="Applied">{day(p.created_at)}</td>
                  <td data-label="Status"><span className={p.done ? 'badge ok' : 'badge'}>{p.done ? 'Done' : 'New'}</span></td>
                  <td className="row-actions">
                    <button className="mini" onClick={() => toggle(p)}>{p.done ? 'Undo' : 'Mark done'}</button>
                    <button className="mini danger" onClick={() => remove(p)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="count">Showing {shown.length} of {people.length}</p>
    </>
  )
}
