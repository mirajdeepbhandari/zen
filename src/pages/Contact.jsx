import { useEffect, useRef, useState } from 'react'
import Icon from '../components/Icon.jsx'
import Faq from '../components/Faq.jsx'
import ChannelLink from '../components/ChannelLink.jsx'
import { services, contact } from '../data/content.js'
import { getFormToken, sendEnquiry } from '../api/contact.js'
import { defaultDialCode } from '../data/dialCodes.js'
import { countries, flag } from '../data/countries.js'

// "Contact us" page: on the left the ways to reach us (email, LinkedIn, Facebook, Instagram),
// on the right the consultation form, and the FAQ underneath. On small screens the two columns stack.
//
// The form is sent to our own backend through src/api/contact.js; the backend emails it to us over SMTP.
// `status` is where the form is: 'idle' (being filled in), 'sending', 'sent', or 'failed'.
export default function Contact() {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('') // why the last attempt failed, in words for the visitor
  const token = useRef('') // proof from the backend that this form was opened on our site

  // Fetch a form token when the page opens.
  useEffect(() => { getFormToken().then((value) => { token.current = value }) }, [])

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const fields = Object.fromEntries(new FormData(e.currentTarget))
    let result = await sendEnquiry(fields, token.current)

    // 401 means the form token expired (the page was open a long time, or the server restarted).
    // Get a fresh one and try once more by ourselves; the short wait is because the backend
    // refuses a token used the instant it was issued.
    if (result.status === 401) {
      token.current = await getFormToken()
      await new Promise((done) => setTimeout(done, 3500))
      result = await sendEnquiry(fields, token.current)
    }

    setError(result.message)
    setStatus(result.ok ? 'sent' : 'failed')
  }

  return (
    <>
      <section className="cta top dark">
        <div className="wrap cta-grid">
          <div>
            <p className="eyebrow">Contact us</p>
            <h1>Let's talk about your <span className="grad">next system.</span></h1>
            <p className="lede">
              Tell us where things stand today. We will propose a scope, a team and a
              timeline, and show you exactly what the first 90 days look like.
            </p>

            <ul className="channels">
              {contact.channels.map(([icon, label, text, href], i) => (
                <li key={label} style={{ '--i': i }}>
                  <ChannelLink href={href}>
                    <span className="icon-box"><Icon name={icon} /></span>
                    <span><small>{label}</small>{text}</span>
                  </ChannelLink>
                </li>
              ))}
            </ul>

            <ul className="cta-points">
              {contact.promises.map((t) => (
                <li key={t}><Icon name="check" />{t}</li>
              ))}
            </ul>
          </div>

          {status === 'sent' ? (
            <div className="form thanks" role="status">
              <span className="icon-box"><Icon name="check" /></span>
              <h3>Thank you.</h3>
              <p>We have your request and will reply within one working day.</p>
              <button className="btn btn-dark" type="button" onClick={() => setStatus('idle')}>Send another message</button>
            </div>
          ) : (
            <form className={status === 'sending' ? 'form is-sending' : 'form'} onSubmit={submit} aria-busy={status === 'sending'}>
              <h3>Request your free consultation</h3>
              <div className="form-row">
                <label>
                  Name
                  <input name="name" autoComplete="name" maxLength={100} required />
                </label>
                <label>
                  Company
                  <input name="company" autoComplete="organization" maxLength={150} />
                </label>
              </div>
              <label>
                Work email
                <input name="email" type="email" autoComplete="email" maxLength={254} required />
              </label>
              {/* Phone is optional: a country code (Nepal +977 by default) and the number without the code. */}
              <div className="tel-field">
                <label htmlFor="phone">Phone <span className="optional">(optional)</span></label>
                <div className="tel-row">
                  <select name="phone_code" defaultValue={defaultDialCode} aria-label="Country code" autoComplete="tel-country-code">
                    {countries.map(([region, code, name]) => <option key={region} value={code}>{flag(region)} {code} {name}</option>)}
                  </select>
                  <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" maxLength={25}
                    pattern="[0-9 ().\-]*" title="Digits only, without the country code" placeholder="98XXXXXXXX" />
                </div>
              </div>
              <label>
                Service
                <select name="service" defaultValue={services[0][1]}>
                  {services.map(([, title]) => <option key={title}>{title}</option>)}
                  <option>Not sure yet</option>
                </select>
              </label>
              <label>
                Project details
                <textarea name="message" rows="4" maxLength={5000} required />
              </label>
              {/* Spam trap: a field people never see. Spam robots fill it in, and the backend then drops the message. */}
              <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              {/* If sending failed, show the reason and offer the direct email address. What was typed stays in the form. */}
              {status === 'failed' && (
                <p className="form-error" role="alert">
                  {error}{' '}
                  You can also email us at <a className="text-link" href={`mailto:${contact.email}`}>{contact.email}</a>.
                </p>
              )}

              <button className="btn btn-primary btn-lg" type="submit" disabled={status === 'sending'}>
                {/* While sending: a spinner and a light sweeping across the button; the fields fade back. */}
                {status === 'sending' ? <><span className="send-spinner" aria-hidden="true" />Sending your message…</> : 'Request consultation'}
              </button>
              <p className="privacy">We respect your privacy. Your details are never shared.</p>
            </form>
          )}
        </div>
      </section>

      <Faq help={false} />
    </>
  )
}
