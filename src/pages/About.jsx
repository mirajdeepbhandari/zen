import Icon from '../components/Icon.jsx'
import PageHero from '../components/PageHero.jsx'
import Band from '../components/Band.jsx'
import Stats from '../components/Stats.jsx'
import Process from '../components/Process.jsx'
import Clients from '../components/Clients.jsx'
import { why } from '../data/content.js'

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="You are not outsourcing your technology. You are strengthening it."
        lede="We measure our work by what your team can do afterwards, not by the number of tickets closed."
        image="/media/about.jpg"
      />
      <section className="section">
        <div className="wrap split">
          <div className="sticky">
            <p className="eyebrow">Why choose us</p>
            <h2>A partner that works the way your team does.</h2>
            <a href="/contact" className="btn btn-dark">Book a consultation</a>
          </div>
          <ul className="why">
            {why.map(([icon, title, text]) => (
              <li key={title}>
                <span className="icon-box"><Icon name={icon} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process />

      <section className="section">
        <div className="wrap">
          <Clients />
          <Stats />
        </div>
      </section>
      <Band />
    </>
  )
}
