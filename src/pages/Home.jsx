import Icon from '../components/Icon.jsx'
import Band from '../components/Band.jsx'
import Clients from '../components/Clients.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Faq from '../components/Faq.jsx'
import Stats from '../components/Stats.jsx'
import Stage from '../components/Stage.jsx'
import DotWave from '../components/DotWave.jsx'
import ChannelLink from '../components/ChannelLink.jsx'
import { problems, services, trust, forthLedger } from '../data/content.js'

export default function Home() {
  return (
    <>
      <section className="hero dark">
        {/* The dots keep clear of the hero text and stop above the "What you get" strip. */}
        <DotWave avoid=".hero-copy" until=".trust" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">AI · Software · IT services · Finance consulting</p>
            <h1>
              Solutions that <span className="grad">drive Business.</span>
            </h1>
            <p className="lede">
              FORTHZEN designs, builds and runs software, AI and cloud systems for growing
              companies, so your team spends less time on workarounds and more time on growth.
            </p>
            <div className="hero-ctas">
              <a href="/contact" className="btn btn-primary btn-lg">
                Book a consultation <Icon name="arrow" />
              </a>
              <a href="/services" className="btn btn-outline btn-lg">Explore services</a>
            </div>
          </div>

          <Stage />
        </div>

        <div className="wrap">
          <ul className="trust">
            <li className="trust-label">What you get</li>
            {trust.map((t) => (
              <li key={t}><Icon name="check" />{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">What we solve</p>
            <h2>Technology should speed the business up, not slow it down.</h2>
            <p className="sub">
              Most companies come to us with one of these four problems. Here is how
              we fix each one.
            </p>
            <a href="/contact" className="btn btn-dark">Talk to an engineer <Icon name="arrow" /></a>
          </div>
          <ul className="problems">
            {/* Each card: a faint number, an icon, the problem, then how we fix it. */}
            {problems.map(([icon, title, text, fix], i) => (
              <li key={title}>
                <span className="problem-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="icon-box"><Icon name={icon} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <div className="problem-fix"><Icon name="check" />{fix}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">What we do</p>
            <h2>Specialist support across AI, software and IT.</h2>
          </div>
          <div className="cards">
            {services.map(([icon, title, text]) => (
              <a key={title} href="/services">
                <span className="icon-box"><Icon name={icon} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </a>
            ))}
            {/* Forth Ledger: one wide, dark card across the whole row. It opens forthledger.com in a new tab. */}
            <ChannelLink href={forthLedger.url} className="wide">
              <span className="icon-box"><Icon name="ledger" /></span>
              <div>
                <p className="card-tag">{forthLedger.intro} · {forthLedger.name}</p>
                <h3>{forthLedger.title}</h3>
                <p>{forthLedger.text}</p>
              </div>
              <span className="card-more">{forthLedger.linkText} <Icon name="arrow" /></span>
            </ChannelLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Results and clients</p>
            <h2>Results that matter.</h2>
          </div>
          <Clients />
          <Stats />
        </div>
      </section>

      <Testimonials />
      <Faq />
      <Band />
    </>
  )
}
