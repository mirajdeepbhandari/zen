import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import useOnScreen from './useOnScreen.js'
import { testimonials } from '../data/content.js'

const AUTOPLAY_MS = 6000 // how long each testimonial stays before the slider moves on

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// "Testimonials": a slider that shows one client quote at a time, with the person's photo.
//
// How it works: the slides sit side by side in a strip that scrolls sideways and snaps to each
// slide. The browser therefore handles touch swiping by itself; the arrows, the dots and the
// autoplay simply scroll the strip to the right place.
export default function Testimonials() {
  const strip = useRef(null)
  const [active, setActive] = useState(0) // which slide is showing
  const [paused, setPaused] = useState(false) // true while the visitor hovers or tabs into the slider
  const onScreen = useOnScreen(strip) // false while the slider is scrolled out of view
  const count = testimonials.length

  // Scroll to a slide. Going past either end wraps around to the other.
  const go = (index) => {
    const el = strip.current
    const next = (index + count) % count
    el.scrollTo({ left: next * el.clientWidth, behavior: reducedMotion() ? 'auto' : 'smooth' })
  }

  // Autoplay. It scrolls the strip only, never the page. It stops while the visitor is using the
  // slider, while the slider is out of view, and when the visitor has asked for reduced motion.
  useEffect(() => {
    if (paused || !onScreen || reducedMotion()) return
    const timer = setTimeout(() => go(active + 1), AUTOPLAY_MS)
    return () => clearTimeout(timer)
  }, [active, paused, onScreen])

  return (
    <section className="section alt">
      <div className="wrap">
        <div className="head center">
          <p className="eyebrow">Testimonials</p>
          <h2>What our clients say.</h2>
        </div>

        <div
          className="slider"
          role="group"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div
            className="slides"
            ref={strip}
            // Whichever slide is closest to the left edge is the active one (also after a swipe).
            onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          >
            {testimonials.map(([quote, name, role, photo], i) => (
              <div key={name} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${count}`}>
                <figure className="quote-card">
                  <img src={photo} alt={`Portrait of ${name}`} width="64" height="64" loading="lazy" decoding="async" />
                  <blockquote>{quote}</blockquote>
                  <figcaption><strong>{name}</strong>{role}</figcaption>
                </figure>
              </div>
            ))}
          </div>

          <div className="slider-nav">
            <button type="button" className="slider-arrow" aria-label="Previous testimonial" onClick={() => go(active - 1)}>
              <Icon name="arrow" />
            </button>
            <div className="slider-dots">
              {testimonials.map(([, name], i) => (
                <button
                  key={name}
                  type="button"
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-current={i === active}
                  onClick={() => go(i)}
                />
              ))}
            </div>
            <button type="button" className="slider-arrow" aria-label="Next testimonial" onClick={() => go(active + 1)}>
              <Icon name="arrow" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
