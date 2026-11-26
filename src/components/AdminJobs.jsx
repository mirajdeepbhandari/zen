import { Fragment, useState } from 'react'
import Icon from './Icon.jsx'
import Markdown from './Markdown.jsx'
import { day } from '../api/careers.js'

const types = ['Full-time', 'Part-time', 'Contract', 'Internship']

// Admin: create, view, edit and delete the jobs shown on the careers page.
// `editing` is null (just the list), 'new' (empty form) or a job (form filled in to edit it).
export default function AdminJobs({ jobs, run, reload }) {
  const [editing, setEditing] = useState(null)
  const [viewing, setViewing] = useState(null)
  const [search, setSearch] = useState('')
  const [newest, setNewest] = useState(true)

  const save = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const body = { ...data, open: data.open === 'on' }
    const result = editing === 'new' ? await run('/jobs', { method: 'POST', body }) : await run(`/jobs/${editing.id}`, { method: 'PUT', body })
    if (result.ok) { setEditing(null); reload() }
  }

  const remove = async (job) => {
    if (!confirm(`Delete "${job.title}"? Its ${job.applicants} applicant(s) are deleted too.`)) return
    if ((await run(`/jobs/${job.id}`, { method: 'DELETE' })).ok) reload()
  }

  if (editing) {
    return (
      <form className="form" onSubmit={save} key={editing.id || 'new'}>
        <h3>{editing === 'new' ? 'New job' : `Edit: ${editing.title}`}</h3>
        <label>Title<input name="title" defaultValue={editing.title} maxLength={150} placeholder="Senior Python Developer" required autoFocus /></label>
        <div className="form-row">
          <label>Location<input name="location" defaultValue={editing.location} maxLength={100} placeholder="Kathmandu / Remote" /></label>
          <label>Type
            <select name="type" defaultValue={editing.type || types[0]}>{types.map((t) => <option key={t}>{t}</option>)}</select>
          </label>
        </div>
        <label>Description (Markdown supported: **bold**, - lists, ## headings)
          <textarea name="description" rows="10" defaultValue={editing.description} maxLength={10000} placeholder="What the role is, what you expect, what you offer." required />
        </label>
        <label className="check"><input name="open" type="checkbox" defaultChecked={editing === 'new' || !!editing.open} />Open (shown on the careers page)</label>
        <div className="admin-actions">
          <button className="btn btn-primary" type="submit">{editing === 'new' ? 'Post job' : 'Save changes'}</button>
          <button className="btn btn-outline" type="button" onClick={() => setEditing(null)}>Cancel</button>
        </div>
      </form>
    )
  }

  const words = search.trim().toLowerCase()
  const shown = jobs
    .filter((j) => `${j.title} ${j.location} ${j.type}`.toLowerCase().includes(words))
    .toSorted((a, b) => (newest ? b.created_at - a.created_at : a.created_at - b.created_at))

  return (
    <>
      <div className="admin-head">
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search jobs" aria-label="Search jobs" />
        <button className="mini" onClick={() => setNewest(!newest)}>Date: {newest ? 'newest first' : 'oldest first'}</button>
        <button className="btn btn-primary" onClick={() => setEditing('new')}><Icon name="plus" />New job</button>
      </div>

      {shown.length === 0 ? (
        <div className="empty">
          <span className="icon-box"><Icon name="briefcase" /></span>
          <h3>{jobs.length ? 'No job matches your search' : 'No jobs yet'}</h3>
          <p>{jobs.length ? 'Try a different word.' : 'Post your first job and it shows on the careers page straight away.'}</p>
          {!jobs.length && <button className="btn btn-primary" onClick={() => setEditing('new')}><Icon name="plus" />Post a job</button>}
        </div>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Title</th><th>Type</th><th>Location</th><th>Status</th><th>Applicants</th><th>Posted</th><th /></tr></thead>
            <tbody>
              {shown.map((job) => (
                <Fragment key={job.id}>
                  <tr>
                    <td data-label="Title"><strong>{job.title}</strong></td>
                    <td data-label="Type">{job.type}</td>
                    <td data-label="Location">{job.location || '–'}</td>
                    <td data-label="Status"><span className={job.open ? 'badge ok' : 'badge off'}>{job.open ? 'Open' : 'Closed'}</span></td>
                    <td data-label="Applicants">{job.applicants}</td>
                    <td data-label="Posted">{day(job.created_at)}</td>
                    <td className="row-actions">
                      <button className="mini" onClick={() => setViewing(viewing === job.id ? null : job.id)}>{viewing === job.id ? 'Hide' : 'View'}</button>
                      <button className="mini" onClick={() => setEditing(job)}>Edit</button>
                      <button className="mini danger" onClick={() => remove(job)}>Delete</button>
                    </td>
                  </tr>
                  {viewing === job.id && <tr className="detail"><td colSpan={7}><Markdown text={job.description} className="job-text" /></td></tr>}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
