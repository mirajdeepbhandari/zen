import { useState } from 'react'
import Icon from './Icon.jsx'
import { faqs } from '../data/content.js'

// "Frequently Asked Questions".
// Wide screens: the heading and a dark "Still have questions?" card stay in view on the left
// while the questions scroll on the right. Small screens: one column in the order
// heading, questions, card.
//
// One question is open at a time. The open one turns into a dark card: its icon tilts, the plus
// becomes a minus, and the answer's row grows from zero to its natural height. All of that is
// CSS (see "FAQ" in index.css); this file only tracks which question is open.
//
// `help` shows the "Still have questions?" card. The contact page turns it off, because the
// card would link to the page you are already on.
export default function Faq({ help = true }) {
  const [open, setOpen] = useState(0) // index of the open question, or -1 when all are closed

  return (
    <section className="section faq-section">
      <div className="wrap faq-layout">
        <div className="faq-side">
          <div className="faq-intro">
            <p className="eyebrow">FAQ</p>
            <h2>Frequently Asked <span className="accent">Questions</span></h2>
            <p className="sub">Short answers to the questions we hear most from new clients.</p>
          </div>

          {help && (
            <aside className="faq-help">
              <span className="icon-box"><Icon name="phone" /></span>
              <div>
                <h3>Still have questions?</h3>
                <p>Talk to an engineer, not a salesperson. We reply within one working day.</p>
              </div>
              <a className="btn btn-primary" href="/contact">Contact us <Icon name="arrow" /></a>
            </aside>
          )}
        </div>

        <div className="faq">
          {faqs.map(([question, answer, icon], i) => {
            const isOpen = i === open
            return (
              <div key={question} className={isOpen ? 'faq-item open' : 'faq-item'}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="faq-icon"><Icon name={icon} /></span>
                    <span>{question}</span>
                    <span className="faq-toggle" aria-hidden="true" />
                  </button>
                </h3>
                {/* `inert` keeps a closed answer out of the tab order and away from screen readers. */}
                <div className="faq-panel" id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} inert={!isOpen}>
                  <div><p>{answer}</p></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
