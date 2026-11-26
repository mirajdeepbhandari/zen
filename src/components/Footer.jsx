import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import ChannelLink from './ChannelLink.jsx'
import { nav, services, contact } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="footer dark">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p>AI, software development and IT services for growing, modern businesses.</p>
          {/* Round icon buttons for email and each social profile */}
          <div className="socials">
            {contact.channels.map(([icon, label, , href]) => (
              <ChannelLink key={label} href={href} aria-label={label} title={label}>
                <Icon name={icon} />
              </ChannelLink>
            ))}
          </div>
        </div>
        <div>
          <h4>Services</h4>
          {services.map(([, title]) => <a key={title} href="/services">{title}</a>)}
        </div>
        <div>
          <h4>Company</h4>
          {nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href="/contact">Book a consultation</a>
        </div>
      </div>
      <div className="wrap footer-base">
        <div className="footer-legal">
          <span>© {new Date().getFullYear()} FORTHZEN. All rights reserved.</span>
          <nav aria-label="Legal">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms &amp; Conditions</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
