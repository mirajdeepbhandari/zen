// Calls to our backend (backend/main.py) for the contact form.
// Every backend address the website uses lives in this folder, so pages never call fetch themselves.

// Step 1: ask the backend for a form token (signed and short-lived; the backend refuses a form without one).
// Returns '' when the backend cannot be reached.
export async function getFormToken() {
  try {
    const reply = await fetch('/api/token')
    return reply.ok ? (await reply.json()).token : ''
  } catch {
    return ''
  }
}

// Step 2: send the enquiry. `fields` is the form as an object: name, company, email, phone_code, phone, service, message, website.
// Returns { ok, status, message }:
//   ok       true when the backend accepted the enquiry and emailed it to us
//   status   the backend's reply code (0 when there was no reply at all)
//   message  what to show the visitor when it failed
export async function sendEnquiry(fields, token) {
  let reply
  try {
    reply = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Form-Token': token },
      body: JSON.stringify(fields),
    })
  } catch {
    return { ok: false, status: 0, message: 'We could not reach our server. Please check your internet connection and try again.' }
  }
  if (reply.ok) return { ok: true, status: reply.status, message: '' }

  // The backend explains most failures in plain words (too many messages, mail problem, and so on).
  const detail = (await reply.json().catch(() => ({}))).detail
  if (typeof detail === 'string') return { ok: false, status: reply.status, message: detail }

  // A form it could not accept: it lists the fields that are wrong, e.g. "email".
  if (Array.isArray(detail)) {
    const fields = [...new Set(detail.map((problem) => problem.loc?.at(-1)).filter(Boolean))]
    return { ok: false, status: reply.status, message: `Please check what you entered for: ${fields.join(', ')}.` }
  }
  return { ok: false, status: reply.status, message: 'Sorry, your message could not be sent. Please try again.' }
}
