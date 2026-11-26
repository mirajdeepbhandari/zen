import Icon from '../components/Icon.jsx'
import PageHero from '../components/PageHero.jsx'

// Shown for any address that is not one of the site's pages.
export default function NotFound() {
  return (
    <PageHero
      eyebrow="404"
      title="This page does not exist."
      lede="The address may be mistyped, or the page may have moved."
      actions={<a href="/" className="btn btn-primary btn-lg">Back to the home page <Icon name="arrow" /></a>}
    />
  )
}
