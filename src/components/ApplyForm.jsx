import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { getFormToken } from '../api/contact.js'
import { requestCode, applyToJob } from '../api/careers.js'
import { defaultDialCode } from '../data/dialCodes.js'
import { countries, flag } from '../data/countries.js'

const MAX_CV = 5_000_000

// Job application: name, email, phone and a PDF CV. The applicant first asks for a code by email;
// the form can be sent only once that code is typed in (the backend checks it).
// `step`: 'form' (filling in), 'sending', 'sent'.
export default function ApplyForm({ job }) {
  const [step, setStep] = useState('form')
  const [codeSent, setCodeSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const token = useRef('')
  const form = useRef(null)
  const sent = useRef(null)

  useEffect(() => { getFormToken().then((value) => { token.current = value }) }, [])
  // Submitting shrinks the form down to this short message; scroll it into view so it's seen.
  useEffect(() => { if (step === 'sent') sent.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }, [step])

  const sendCode = async () => {
    const email = form.current.elements.email
    if (!email.reportValidity()) return
    setBusy(true); setError(''); setNotice('')
    const result = await requestCode(job.id, email.value, token.current)
    setBusy(false)
    if (result.ok) { setCodeSent(true); setNotice(`We sent a 6-digit code to ${email.value}. It works for 10 minutes.`) }
    else setError(result.message)
  }

  const submit = async (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (data.get('cv').size > MAX_CV) return setError('The CV must be 5 MB or smaller.')
    setStep('sending'); setError('')
    const result = await applyToJob(job.id, data, token.current)
    if (result.ok) setStep('sent')
    else { setError(result.message); setStep('form') }
  }

  if (step === 'sent') {
    return (
      <div ref={sent} className="form apply thanks" role="status">
        <span className="icon-box"><Icon name="check" /></span>
        <h3>Application sent</h3>
        <p>Thank you for applying for <strong>{job.title.trim()}</strong>. We will be in touch if your profile fits.</p>
      </div>
    )
  }

  const sending = step === 'sending'
  return (
    <form ref={form} className={sending ? 'form apply is-sending' : 'form apply'} onSubmit={submit} aria-busy={sending}>
      <h3>Apply for {job.title}</h3>
      <label>
        Full name
        <input name="name" autoComplete="name" maxLength={100} required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" maxLength={254} required readOnly={codeSent} />
      </label>
      <div className="tel-field">
        <label htmlFor={`phone-${job.id}`}>Phone number</label>
        <div className="tel-row">
          <select name="phone_code" defaultValue={defaultDialCode} aria-label="Country code">
            {countries.map(([region, code, name]) => <option key={region} value={code}>{flag(region)} {code} {name}</option>)}
          </select>
          <input id={`phone-${job.id}`} name="phone" type="tel" inputMode="tel" maxLength={25} required
            pattern="[0-9 ().\-]*" title="Digits only, without the country code" placeholder="98XXXXXXXX" />
        </div>
      </div>
      <label>
        CV (PDF, up to 5 MB)
        <input name="cv" type="file" accept="application/pdf,.pdf" required />
      </label>

      <div className="code-row">
        <label>
          Email verification code
          <input name="code" inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6}
            placeholder="6-digit code" disabled={!codeSent} required />
        </label>
        <button className="btn btn-outline" type="button" onClick={sendCode} disabled={busy || sending}>
          {codeSent ? 'Resend code' : 'Send code'}
        </button>
      </div>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {notice && <p className="form-note" role="status">{notice}</p>}
      {error && <p className="form-error" role="alert">{error}</p>}

      <button className="btn btn-primary btn-lg" type="submit" disabled={!codeSent || sending}>
        {sending ? <><span className="send-spinner" aria-hidden="true" />Sending your application…</> : 'Submit application'}
      </button>
    </form>
  )
}
