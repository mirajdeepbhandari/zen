import Icon from './Icon.jsx'

export default function Band() {
  return (
    <section className="band dark">
      <div className="wrap">
        <h2>Let's build your <span className="grad">next system.</span></h2>
        <p className="lede">
          Tell us where things stand today. We will propose a scope, a team and a timeline.
        </p>
        <a href="/contact" className="btn btn-primary btn-lg">
          Book a consultation <Icon name="arrow" />
        </a>
      </div>
    </section>
  )
}
