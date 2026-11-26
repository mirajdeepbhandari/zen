import { useEffect, useRef } from 'react'

// Dot pattern for the hero background. Rows of small see-through white dots, drawn with code on a
// <canvas> (no image). When the mouse moves over the hero, the dots around it rise and fall in
// ripples that spread out from the cursor, like a wave on water. When the mouse leaves, the wave
// settles and the drawing stops, so an idle page costs nothing.
//
// To use it: put <DotWave /> inside a section that has `position: relative`.
// It is switched off on small screens (phones and small tablets), where there is no mouse to hover with.

// Settings you can tune:
const GAP = 24 // distance between dots, in pixels
const SIZE = 1.3 // radius of a resting dot
const REACH = 190 // how far from the cursor the wave is felt, in pixels
const HEIGHT = 7 // how far a dot moves up and down at the centre of the wave
const SPEED = 1.7 // how fast the ripples travel outwards (lower = slower, calmer wave)
const FOLLOW = 0.06 // how quickly the wave catches up with the cursor (lower = more delay)
const SWELL = 0.035 // how quickly the wave builds up and dies down (lower = gentler)
const RIPPLE = 0.045 // how tightly packed the ripples are (higher = more rings)
const REST_ALPHA = 0.2 // how see-through a resting dot is (0 = invisible, 1 = solid white)

const CLEAR_EDGE = 70 // around the text, dots fade back in over this many pixels

// `avoid` is a CSS selector for a block inside the section (the hero text) that the dots must
// stay away from: no dots are drawn behind it, and they fade in softly around its edges.
// `until` is a CSS selector for a block the dots must stay above: they fade out just before
// its top edge and none are drawn at or below it.
export default function DotWave({ avoid, until }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const host = canvas.parentElement // the section the dots cover; the mouse is tracked over it
    const ctx = canvas.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let aim = { x: 0, y: 0 } // where the mouse really is
    let pointer = { x: 0, y: 0 } // centre of the wave; it trails behind `aim` for a soft, delayed feel
    let target = 0 // 1 while the mouse is over the section, 0 otherwise
    let strength = 0 // eases towards `target`, so the wave swells and settles smoothly
    let frame = 0 // id of the scheduled animation frame; 0 means nothing is scheduled
    const special = [] // scratch list reused every frame: x, y, size, alpha for each dot painted on its own
    let clear = null // the area to keep free of dots: { left, top, right, bottom }, or null
    let floor = null // the height the dots must stay above, or null for no limit

    // How visible a dot at (x, y) may be: 0 inside the clear area, rising to 1 a little way outside it.
    const visibility = (x, y) => {
      let show = 1
      if (clear) {
        const dx = Math.max(clear.left - x, 0, x - clear.right)
        const dy = Math.max(clear.top - y, 0, y - clear.bottom)
        show = Math.min(Math.hypot(dx, dy) / CLEAR_EDGE, 1)
      }
      // Below `floor` there are no dots; just above it they fade out.
      if (floor !== null) show *= Math.min(Math.max((floor - y) / CLEAR_EDGE, 0), 1)
      return show
    }

    // Draw every dot once. Schedules itself again only while the wave is moving.
    const draw = (time) => {
      frame = 0
      strength += (target - strength) * SWELL
      pointer.x += (aim.x - pointer.x) * FOLLOW
      pointer.y += (aim.y - pointer.y) * FOLLOW
      if (target === 0 && strength < 0.01) strength = 0

      ctx.clearRect(0, 0, width, height)
      const seconds = time / 1000
      const full = Math.PI * 2
      for (let y = GAP / 2; y < height; y += GAP) {
        // Rows near the top are fainter; they reach full strength 60% of the way down.
        const fade = Math.min(y / (height * 0.6), 1)
        // Speed: every resting dot in a row looks the same, so they are collected into one shape
        // and painted in a single go. Only dots that differ are painted one by one.
        let rowHasDots = false
        ctx.beginPath()
        for (let x = GAP / 2; x < width; x += GAP) {
          const show = visibility(x, y)
          if (!show) continue // this dot would sit behind the text: leave it out
          let lift = 0 // how far this dot is pushed up or down right now
          let near = 0 // 1 right under the cursor, falling to 0 further away
          if (strength) {
            const distance = Math.hypot(x - pointer.x, y - pointer.y)
            if (distance < REACH * 2.2) {
              near = Math.exp(-((distance / REACH) ** 2)) * strength
              lift = Math.sin(distance * RIPPLE - seconds * SPEED) * HEIGHT * near
            }
          }
          if (show === 1 && near < 0.004) {
            // An ordinary resting dot: add it to the row's shared shape.
            ctx.moveTo(x + SIZE, y)
            ctx.arc(x, y, SIZE, 0, full)
            rowHasDots = true
          } else {
            special.push(x, y + lift, SIZE + near * 1.1, (REST_ALPHA + near * 0.6) * show * fade)
          }
        }
        if (rowHasDots) {
          ctx.globalAlpha = REST_ALPHA * fade
          ctx.fill()
        }
      }
      // The dots in the wave, and the ones fading out near the text: brighter, larger or fainter than the rest.
      for (let i = 0; i < special.length; i += 4) {
        ctx.globalAlpha = special[i + 3]
        ctx.beginPath()
        ctx.arc(special[i], special[i + 1], special[i + 2], 0, full)
        ctx.fill()
      }
      special.length = 0
      if (strength) frame = requestAnimationFrame(draw)
    }

    // Ask for one redraw, unless one is already on its way.
    const wake = () => {
      if (width && !frame) frame = requestAnimationFrame(draw) // width is 0 while the dots are switched off
    }

    // Match the canvas to the section's size (and to sharp, high-density screens), then redraw.
    const resize = () => {
      // On small screens the stylesheet hides the canvas (see ".dot-wave" in index.css): do no work at all.
      if (getComputedStyle(canvas).display === 'none') {
        width = 0
        return
      }
      const density = Math.min(window.devicePixelRatio || 1, 2)
      width = host.clientWidth
      height = host.clientHeight
      canvas.width = width * density
      canvas.height = height * density
      ctx.setTransform(density, 0, 0, density, 0, 0)
      ctx.fillStyle = '#fff'
      // Measure the block to keep clear, in the same coordinates as the dots.
      const block = avoid && host.querySelector(avoid)
      if (block) {
        const outer = host.getBoundingClientRect()
        const inner = block.getBoundingClientRect()
        clear = { left: inner.left - outer.left, top: inner.top - outer.top, right: inner.right - outer.left, bottom: inner.bottom - outer.top }
      } else {
        clear = null
      }
      const limit = until && host.querySelector(until)
      floor = limit ? limit.getBoundingClientRect().top - host.getBoundingClientRect().top : null
      wake()
    }

    const move = (e) => {
      const box = host.getBoundingClientRect()
      aim = { x: e.clientX - box.left, y: e.clientY - box.top }
      if (!strength) pointer = { ...aim } // a fresh wave starts under the cursor, not where the last one ended
      target = 1
      wake()
    }
    const leave = () => {
      target = 0
      wake()
    }

    const observer = new ResizeObserver(resize) // also runs once straight away
    observer.observe(host)
    // With "reduce motion" turned on, the dots are drawn once and never move.
    if (!still) {
      host.addEventListener('pointermove', move)
      host.addEventListener('pointerleave', leave)
      host.addEventListener('pointercancel', leave)
    }
    return () => {
      observer.disconnect()
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
      host.removeEventListener('pointercancel', leave)
      cancelAnimationFrame(frame)
    }
  }, [avoid, until])

  return <canvas ref={ref} className="dot-wave" aria-hidden="true" />
}
