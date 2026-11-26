import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import PageHero from '../components/PageHero.jsx'
import Band from '../components/Band.jsx'
import ServicePipeline from '../components/ServicePipeline.jsx'
import ProblemToService from '../components/ProblemToService.jsx'
import { services } from '../data/content.js'

// Services page: the hero with the pipeline animation, the "we start with your problem" section,
// then the list of services.
// Left: each service opens and closes when you click it (one open at a time).
// Right (wide screens only): a dark panel with the key points of the service you opened last.
export default function Services() {
  const [active, setActive] = useState(0) // the open service, or -1 when all are closed
  const [shown, setShown] = useState(0) // the service in the right-hand panel: the last one opened
  const current = services[shown]

  // Click an open service to close it; click a closed one to open it (and show it in the panel).
  const toggle = (i) => {
    if (i === active) return setActive(-1)
    setActive(i)
    setShown(i)
  }

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Specialist support across AI, software and IT."
        lede="We start by understanding your business and the problem holding it back, then shape a service around it. Six practices, one team."
        actions={
          <>
            <a href="/contact" className="btn btn-primary btn-lg">Book a consultation <Icon name="arrow" /></a>
            <a href="#all-services" className="btn btn-outline btn-lg">Explore services</a>
          </>
        }
      >
        <ServicePipeline />
      </PageHero>
      <ProblemToService />
      <section className="section" id="all-services">
        <div className="wrap">
          <div className="services">
            <ul className="service-list">
              {services.map(([, title, text, points], i) => {
                const isOpen = i === active
                return (
                  <li key={title} className={isOpen ? 'is-open' : ''}>
                    <button aria-expanded={isOpen} onClick={() => toggle(i)}>
                      <span className="num">{String(i + 1).padStart(2, '0')}</span>
                      <span className="service-title">{title}</span>
                      <Icon name="chevron" />
                    </button>
                    {/* The fold slides open and shut (see ".service-fold" in index.css).
                        `inert` keeps a closed one out of the tab order and away from screen readers. */}
                    <div className="service-fold" inert={!isOpen}>
                      <div>
                        <div className="service-body">
                          <p>{text}</p>
                          {/* The key points appear here only on small screens, where the
                              right-hand panel is hidden. On wide screens the panel shows them. */}
                          <ul className="bullets only-mobile">
                            {points.map((p) => <li key={p}><Icon name="check" />{p}</li>)}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>

            <div className="service-panel dark">
              <span className="icon-box"><Icon name={current[0]} /></span>
              <h3>{current[1]}</h3>
              <ul className="bullets">
                {current[3].map((p) => <li key={p}><Icon name="check" />{p}</li>)}
              </ul>
              <a href="/contact" className="panel-link">Talk to us about this <Icon name="arrow" /></a>
            </div>
          </div>
        </div>
      </section>
      <Band />
    </>
  )
}
