import Media from './Media.jsx'
import DotWave from './DotWave.jsx'

// The dark banner at the top of every page except the home page.
// Left: small label, heading, intro text and, if given, buttons. Right: a visual.
//
//   eyebrow, title, lede  the three pieces of text
//   actions               optional buttons shown under the text
//   children              optional visual for the right side (for example an animation)
//   image                 optional picture for the right side, used when there are no children
export default function PageHero({ eyebrow, title, lede, image, actions, children }) {
  return (
    <section className="page-hero dark">
      {/* Background dots that ripple under the mouse; they keep clear of the text. */}
      <DotWave avoid=".page-hero-copy" />
      <div className="wrap">
        <div className="page-hero-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lede">{lede}</p>
          {actions && <div className="hero-ctas">{actions}</div>}
        </div>
        {children || (image && <Media src={image} />)}
      </div>
    </section>
  )
}
