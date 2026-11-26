import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import Careers from './pages/Careers.jsx'
import Admin from './pages/Admin.jsx'
import AdminReset from './pages/AdminReset.jsx'
import NotFound from './pages/NotFound.jsx'

const pages = {
  '/': [Home, ''],
  '/services': [Services, 'Services'],
  '/about': [About, 'About'],
  '/careers': [Careers, 'Careers'],
  '/contact': [Contact, 'Contact us'],
  '/admin': [Admin, 'Admin'],
  '/admin/reset': [AdminReset, 'Reset password'],
  '/privacy': [Privacy, 'Privacy Policy'],
  '/terms': [Terms, 'Terms & Conditions'],
}

const here = () => location.pathname.replace(/\/+$/, '') || '/'

export default function App() {
  const [path, setPath] = useState(here)
  const [Page, title] = pages[path] || [NotFound, 'Page not found']
  const admin = path.startsWith('/admin') // the admin screens have no site header or footer

  // ponytail: ~15-line History API router instead of react-router. Deep links need the
  // web host to serve index.html for every address (most hosts have a setting for this). Swap in
  // react-router when you need nested routes, params or data loading.
  useEffect(() => {
    const sync = () => setPath(here())
    const onClick = (e) => {
      const a = e.target.closest?.('a[href]')
      if (!a || a.origin !== location.origin || a.target || a.hash) return
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      if (a.pathname !== location.pathname) history.pushState(null, '', a.pathname)
      sync()
      window.scrollTo({ top: 0, behavior: 'instant' }) // jump, do not glide, to the top of the new page
      document.querySelector('main')?.focus({ preventScroll: true }) // keyboard and screen-reader users start at the new content
    }
    window.addEventListener('popstate', sync)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('popstate', sync)
      document.removeEventListener('click', onClick)
    }
  }, [])

  useEffect(() => {
    document.title = title ? `${title} | FORTHZEN` : 'FORTHZEN'
  }, [title])

  return (
    <>
      {!admin && <Header path={path} />}
      <main tabIndex={-1}>
        <Page />
      </main>
      {!admin && <Footer />}
    </>
  )
}
