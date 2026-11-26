import { useEffect, useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import ApplyForm from '../components/ApplyForm.jsx'
import Markdown from '../components/Markdown.jsx'
import Icon from '../components/Icon.jsx'
import { getJobs } from '../api/careers.js'
import { careers } from '../data/content.js'

const day = (seconds) => new Date(seconds * 1000).toLocaleDateString('en', { year: 'numeric', month: 'short', day: 'numeric' })

// ponytail: guesses "longer than 3 lines" from the text, measure the element if the guess is ever wrong
const isLong = (job) => job.description.length > 240 || job.description.split('\n').length > 3

// Careers page: the open jobs the admin has posted. "Apply" opens the application form under the job.
export default function Careers() {
  const [jobs, setJobs] = useState(null) // null while loading
  const [error, setError] = useState('')
  const [applying, setApplying] = useState(null) // id of the job whose form is open
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState([]) // ids of the jobs whose description is expanded

  useEffect(() => {
    getJobs().then((result) => {
      if (result.ok) setJobs(result.data)
      else { setJobs([]); setError(result.message) }
    })
  }, [])

  const words = search.trim().toLowerCase()
  const shown = (jobs || []).filter((j) => `${j.title} ${j.location} ${j.type} ${j.description}`.toLowerCase().includes(words))

  return (
    <>
      <PageHero eyebrow={careers.eyebrow} title={careers.title} lede={careers.lede} />
      <section className="section">
        <div className="wrap jobs">
          {jobs === null && <p className="jobs-empty">Loading open positions…</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
          {jobs?.length === 0 && !error && (
            <div className="empty">
              <span className="icon-box"><Icon name="briefcase" /></span>
              <h3>{careers.empty.title}</h3>
              <p>{careers.empty.text}</p>
              <a className="btn btn-primary" href="#apply">{careers.empty.button}</a>
            </div>
          )}
          {jobs?.length > 0 && (
            <div className="jobs-search">
              <label>
                <Icon name="search" />
                <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={careers.search} aria-label={careers.search} />
              </label>
              <span className="count" aria-live="polite">{shown.length} of {jobs.length} open</span>
            </div>
          )}
          {jobs?.length > 0 && shown.length === 0 && (
            <div className="empty">
              <span className="icon-box"><Icon name="search" /></span>
              <h3>{careers.noMatch.title}</h3>
              <p>{careers.noMatch.text}</p>
            </div>
          )}
          {shown.map((job) => (
            <article className="job-card" key={job.id}>
              <header>
                <div>
                  <h2>{job.title}</h2>
                  <p className="job-meta">
                    <span className="badge">{job.type}</span>
                    {job.location && <span>{job.location}</span>}
                    <span>Posted {day(job.created_at)}</span>
                  </p>
                </div>
                <button className="btn btn-primary" type="button" aria-expanded={applying === job.id}
                  onClick={() => { setApplying(applying === job.id ? null : job.id); setOpen(open.filter((id) => id !== job.id)) }}>
                  {applying === job.id ? 'Close' : 'Apply now'}
                </button>
              </header>
              <Markdown text={job.description} className={isLong(job) && !open.includes(job.id) ? 'job-text is-clamped' : 'job-text'} />
              {isLong(job) && (
                <button className="job-more" type="button" aria-expanded={open.includes(job.id)}
                  onClick={() => setOpen(open.includes(job.id) ? open.filter((id) => id !== job.id) : [...open, job.id])}>
                  {open.includes(job.id) ? 'Show less' : 'Show more'}
                </button>
              )}
              {applying === job.id && <ApplyForm job={job} />}
            </article>
          ))}
        </div>
      </section>
      {/* General application: job id 0 means "no particular job" to the backend. */}
      <section className="section alt" id="apply">
        <div className="wrap jobs">
          <div>
            <h2>{careers.general.title}</h2>
            <p className="job-meta">{careers.general.text}</p>
          </div>
          <ApplyForm job={{ id: 0, title: careers.general.role }} />
        </div>
      </section>
    </>
  )
}
