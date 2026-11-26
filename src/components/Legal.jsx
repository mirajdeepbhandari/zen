import PageHero from './PageHero.jsx'

// Layout shared by the Privacy Policy and Terms & Conditions pages.
// `doc` is one of the documents in data/legal.js.
// Wide screens: a list of the sections on the left that stays in view, the text on the right.
// Small screens: the list sits above the text.
export default function Legal({ doc }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={doc.title} lede={`Last updated ${doc.updated}`} />
      <section className="section">
        <div className="wrap legal">
          <nav className="legal-nav" aria-label="On this page">
            <p>On this page</p>
            <ol>
              {doc.sections.map(([heading], i) => (
                <li key={heading}><a href={`#section-${i + 1}`}>{heading}</a></li>
              ))}
            </ol>
          </nav>

          <article className="legal-text">
            <p className="legal-intro">{doc.intro}</p>
            {doc.sections.map(([heading, paragraphs], i) => (
              <section key={heading} id={`section-${i + 1}`}>
                <h2><span className="num">{String(i + 1).padStart(2, '0')}</span>{heading}</h2>
                {paragraphs.map((text) => <p key={text}>{text}</p>)}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  )
}
