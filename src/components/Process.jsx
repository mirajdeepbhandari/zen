import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import StageArt from './StageArt.jsx'
import { steps } from '../data/content.js'

// "How we work": the stages as a pipeline that snakes from top to bottom.
// The round nodes alternate left and right, and a wide curved pipe winds from each node to the
// next. Beside each node is a white card with the stage's text; on the other side is a dark tile
// with a small drawing of that stage. On phones the nodes line up on the left (so the pipe is
// straight) and the drawing sits above the text.
//
// The pipe is an SVG path. Because the cards change height with the screen size, the path cannot
// be written by hand: this file measures where the nodes actually are and draws the pipe through
// them. The pipe itself does not animate; the cards simply fade up as they scroll into view.
export default function Process() {
  const box = useRef(null)
  const [line, setLine] = useState({ path: '', width: 0, height: 0 })

  useEffect(() => {
    const el = box.current

    // Find the centre of every node (relative to the pipeline's box) and join them with S-curves.
    const measure = () => {
      const outer = el.getBoundingClientRect()
      const points = [...el.querySelectorAll('.step-node')].map((node) => {
        const r = node.getBoundingClientRect()
        return [Math.round(r.left + r.width / 2 - outer.left), Math.round(r.top + r.height / 2 - outer.top)]
      })
      const path = points
        .map(([x, y], i) => {
          if (i === 0) return `M${x},${y}`
          const [prevX, prevY] = points[i - 1]
          const bend = Math.round((y - prevY) / 2) // leave the last node going straight down, arrive at this one straight down
          return `C${prevX},${prevY + bend} ${x},${y - bend} ${x},${y}`
        })
        .join(' ')
      const next = { path, width: Math.round(outer.width), height: Math.round(outer.height) }
      // Only update when something really changed.
      setLine((old) => (old.path === next.path && old.width === next.width && old.height === next.height ? old : next))
    }

    // Measure now, and again whenever the pipeline changes size (window resize, fonts loading).
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section alt">
      <div className="wrap">
        <div className="head center">
          <p className="eyebrow">How we work</p>
          <h2>A clear path from discovery to scale.</h2>
          <p className="sub">Seven stages. You always know which one you are in and what comes next.</p>
        </div>

        <div className="process" ref={box}>
          {/* The pipe: a pale tube with a blue core */}
          {line.path && (
            <svg className="process-pipe" width={line.width} height={line.height} viewBox={`0 0 ${line.width} ${line.height}`} aria-hidden="true">
              <defs>
                {/* Top-to-bottom blue. Measured in pixels (userSpaceOnUse) so it also works
                    when the pipe is perfectly straight, as it is on phones. */}
                <linearGradient id="pipe-blue" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={line.height}>
                  <stop offset="0" stopColor="#2f5bff" />
                  <stop offset="1" stopColor="#38bdf8" />
                </linearGradient>
              </defs>
              <path className="pipe-tube" d={line.path} />
              <path className="pipe-core" d={line.path} stroke="url(#pipe-blue)" />
            </svg>
          )}

          <ol>
            {steps.map(([name, headline, text, takeaway, icon], i) => {
              const number = String(i + 1).padStart(2, '0')
              return (
                <li key={name}>
                  {/* Dark tile with the stage's drawing */}
                  <div className="step-art" aria-hidden="true">
                    <StageArt name={name} />
                  </div>

                  <span className="step-node"><Icon name={icon} /></span>

                  <div className="step-card">
                    <p className="step-label"><b>{number}</b>{name}</p>
                    <h3>{headline}</h3>
                    <p>{text}</p>
                    <p className="step-takeaway"><Icon name="check" />{takeaway}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
