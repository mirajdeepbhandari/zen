import { useState } from 'react'
import Icon from './Icon.jsx'
import { clients, clientsIntro } from '../data/content.js'

// One client: its logo only. If the logo file is missing, the name is shown so the row is never empty.
function ClientLogo({ name, src }) {
  const [ok, setOk] = useState(true)
  return ok ? <img src={src} alt={name} loading="lazy" decoding="async" onError={() => setOk(false)} /> : name
}

// "Trusted by leading organizations": a dark panel with a heading, three assurances,
// and one row of client logos that slides sideways without stopping.
// The list is drawn twice so the loop has no gap; the second copy is hidden from screen readers.
export default function Clients() {
  const { title, text, badges } = clientsIntro
  return (
    <div className="clients dark">
      <h3>{title}</h3>
      <p>{text}</p>
      <ul className="assurances">
        {badges.map(([icon, label]) => (
          <li key={label}><Icon name={icon} />{label}</li>
        ))}
      </ul>
      <div className="marquee">
        <div className="marquee-track">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy}>
              {clients.map(([name, logo]) => (
                <li key={name}><ClientLogo name={name} src={logo} /></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
