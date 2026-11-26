import Icon from './Icon.jsx'
import { day } from '../api/careers.js'

// Admin: the first screen. Four numbers, the latest applicants and the open jobs.
export default function AdminOverview({ jobs, people, go }) {
  const open = jobs.filter((j) => j.open)
  const stats = [
    ['briefcase', open.length, 'Open jobs'],
    ['layers', jobs.length, 'Jobs posted'],
    ['users', people.length, 'Applicants'],
    ['clock', people.filter((p) => !p.done).length, 'Waiting for review'],
  ]

  return (
    <>
      <div className="stat-row">
        {stats.map(([icon, number, label]) => (
          <div className="stat" key={label}>
            <span className="icon-box"><Icon name={icon} /></span>
            <div><strong>{number}</strong><small>{label}</small></div>
          </div>
        ))}
      </div>

      <div className="panels">
        <section className="panel">
          <header>
            <h2>Latest applicants</h2>
            <button className="mini" onClick={() => go('applicants')}>View all</button>
          </header>
          {people.length === 0 ? (
            <div className="empty">
              <span className="icon-box"><Icon name="users" /></span>
              <h3>No applicants yet</h3>
              <p>When someone applies on the careers page, they appear here.</p>
            </div>
          ) : (
            <ul>
              {people.slice(0, 5).map((p) => (
                <li key={p.id}>
                  <span className="avatar" aria-hidden="true">{p.name[0].toUpperCase()}</span>
                  <span className="who"><strong>{p.name}</strong><small>{p.job_title} · {day(p.created_at)}</small></span>
                  <span className={p.done ? 'badge ok' : 'badge'}>{p.done ? 'Done' : 'New'}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel">
          <header>
            <h2>Open jobs</h2>
            <button className="mini" onClick={() => go('jobs')}>Manage jobs</button>
          </header>
          {open.length === 0 ? (
            <div className="empty">
              <span className="icon-box"><Icon name="briefcase" /></span>
              <h3>No open jobs</h3>
              <p>Post a job and it shows on the careers page straight away.</p>
              <button className="btn btn-primary" onClick={() => go('jobs')}><Icon name="plus" />Post a job</button>
            </div>
          ) : (
            <ul>
              {open.slice(0, 5).map((job) => (
                <li key={job.id}>
                  <span className="who"><strong>{job.title}</strong><small>{job.type}{job.location && ` · ${job.location}`}</small></span>
                  <span className="badge">{job.applicants} applicant{job.applicants === 1 ? '' : 's'}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  )
}
