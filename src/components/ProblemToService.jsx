import Icon from './Icon.jsx'
import { approach, problemMap, services } from '../data/content.js'

// Services page, "we start with your problem" section.
// Top: one dark panel with the three steps side by side (listen, define, shape).
// Below: a grid of cards. Each card shows what a client says, as a chat bubble, and under it
// the service we build for that problem. Cards go three across, then two, then one on phones.
export default function ProblemToService() {
  return (
    <section className="section alt">
      <div className="wrap">
        <div className="head center">
          <p className="eyebrow">How we think</p>
          <h2>We start with your problem, <span className="accent">not our product.</span></h2>
          <p className="sub">
            Before we suggest anything, we make sure we understand your business as well as you do.
            The service is shaped around the problem, never the other way round.
          </p>
        </div>

        {/* The three steps, in one dark panel */}
        <ol className="approach">
          {approach.map(([title, text, icon], i) => (
            <li key={title}>
              <div className="approach-top">
                <span className="icon-box"><Icon name={icon} /></span>
                <span className="approach-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>

        {/* What clients say, and what we build for each */}
        <ul className="problem-map">
          {problemMap.map(([problem, service, result]) => {
            const icon = services.find((s) => s[1] === service)?.[0]
            return (
              <li key={problem}>
                <div>
                  <p className="map-label">You tell us</p>
                  <p className="said">&ldquo;{problem}&rdquo;</p>
                </div>
                <div>
                  <p className="map-label build">We build</p>
                  <div className="answer">
                    <span className="answer-icon"><Icon name={icon} /></span>
                    <div>
                      <h3>{service}</h3>
                      <p>{result}</p>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        <p className="map-cta">
          Your problem not on the list? <a className="text-link" href="/contact">Tell us what is slowing you down.</a>
        </p>
      </div>
    </section>
  )
}
