import { useEffect, useRef } from 'react'
import Icon from './Icon.jsx'
import useOnScreen from './useOnScreen.js'
import { services, pipeline, logoMark } from '../data/content.js'

// Services page hero animation: one pipeline that feeds every service.
// "Your business" on the left flows into the hub in the middle (the company logo), and the hub
// fans out to the six services on the right along dashed wires. A bright dot runs down each wire
// in turn and the service at its end lights up. Drawn with code, no image.
//
// How it is built: the wires are an SVG drawing 520 units wide and 440 tall. The boxes are
// ordinary HTML placed on top of it at the same coordinates, so their text stays sharp.
//
// Performance: the travelling dots are separate little elements moved with `transform`, which the
// browser can animate on the graphics card without repainting the drawing. Everything pauses while
// the pipeline is scrolled off screen.

const WIDTH = 520
const HEIGHT = 440
const MIDDLE = HEIGHT / 2

const SOURCE_X = 78 // centre of the "Your business" box
const HUB_X = 232 // centre of the hub (the company symbol)
const SERVICE_X = 412 // centre of the column of services
const WIRE_END = 312 // where each wire meets the left edge of a service
const FIRST_Y = 40 // centre of the first service
const ROW = 72 // distance from one service to the next

const STEP = 1.3 // seconds between one service lighting up and the next
const LOOP = 9 // seconds for the whole sequence; must match the 9s animations in index.css
const RUN = 0.9 // seconds a dot takes to run down its wire

// Place a box so that its centre sits on the point (x, y) of the drawing.
const at = (x, y) => ({ left: `${(x / WIDTH) * 100}%`, top: `${(y / HEIGHT) * 100}%` })

// Work out the path a dot follows along a wire, as a list of animation steps.
// Positions are in "cqw" (1cqw = 1% of the drawing's width), so they stay right at any size.
function dotSteps(wire) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('d', wire)
  const length = path.getTotalLength()
  const share = RUN / LOOP // the part of the loop spent travelling
  const SAMPLES = 24
  const steps = []
  for (let i = 0; i <= SAMPLES; i++) {
    const point = path.getPointAtLength((length * i) / SAMPLES)
    steps.push({
      offset: (i / SAMPLES) * share,
      transform: `translate(${((point.x / WIDTH) * 100).toFixed(2)}cqw, ${((point.y / WIDTH) * 100).toFixed(2)}cqw)`,
      opacity: i === 0 ? 0 : 1, // fades in as it leaves the hub
    })
  }
  const end = steps.at(-1).transform
  // After arriving, the dot disappears and waits at the end for the rest of the loop.
  steps.push({ offset: share + 0.012, transform: end, opacity: 0 }, { offset: 1, transform: end, opacity: 0 })
  return steps
}

export default function ServicePipeline() {
  const box = useRef(null)
  const dots = useRef([])
  const moves = useRef([]) // the running dot animations
  const onScreen = useOnScreen(box)

  const sourceWire = `M${SOURCE_X + 68},${MIDDLE} H${HUB_X - 22}`
  const stops = pipeline.map((title, i) => {
    const y = FIRST_Y + i * ROW
    return {
      title,
      y,
      icon: services.find((service) => service[1] === title)?.[0],
      // A smooth S-curve from the right side of the hub to this service.
      wire: `M${HUB_X + 22},${MIDDLE} C${HUB_X + 78},${MIDDLE} ${WIRE_END - 44},${y} ${WIRE_END},${y}`,
      lit: i * STEP, // when this service lights up
      // The dot sets off early enough to arrive exactly as the service lights up.
      packet: (i * STEP - RUN + LOOP) % LOOP,
    }
  })

  // Start one looping animation per dot (unless the visitor asked for reduced motion).
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    moves.current = stops.map((stop, i) =>
      dots.current[i].animate(dotSteps(stop.wire), { duration: LOOP * 1000, delay: stop.packet * 1000, iterations: Infinity }),
    )
    return () => moves.current.forEach((move) => move.cancel())
  }, [])

  // Pause the dots while the pipeline is off screen, and carry on when it comes back.
  useEffect(() => {
    moves.current.forEach((move) => (onScreen ? move.play() : move.pause()))
  }, [onScreen])

  return (
    <div className={onScreen ? 'pipeline-panel' : 'pipeline-panel asleep'} ref={box} aria-hidden="true">
      <div className="pipeline">
        <svg className="pipe-wires" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
          <path className="pipe-wire" d={sourceWire} />
          <path className="pipe-flow" d={sourceWire} pathLength="1" />
          {stops.map(({ title, wire }) => (
            <g key={title}>
              <path className="pipe-wire" d={wire} />
              <path className="pipe-flow" d={wire} pathLength="1" />
            </g>
          ))}
        </svg>

        {/* One travelling dot per wire. */}
        {stops.map(({ title }, i) => (
          <span key={title} className="pipe-dot" ref={(el) => { dots.current[i] = el }} />
        ))}

        <div className="pipe-source" style={at(SOURCE_X, MIDDLE)}>
          <span className="icon-box"><Icon name="spark" /></span>
          <small>It starts with</small>
          Your business
        </div>

        {/* The hub shows the company symbol. */}
        <div className="pipe-hub" style={at(HUB_X, MIDDLE)}>
          <img src={logoMark} alt="" />
        </div>

        <ol>
          {stops.map(({ title, y, icon, lit }) => (
            <li key={title} style={{ ...at(SERVICE_X, y), '--at': `${lit.toFixed(2)}s` }}>
              <span className="icon-box"><Icon name={icon} /></span>
              {title}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
