import { useEffect, useLayoutEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom'
import Nav from './shared/Nav'
import { PortalProvider } from './shared/Portal'
import { startSmoothScroll, scrollToPlace } from './shared/smooth'
import Voyage from './voyage/Voyage'
import TechBrief from './pages/TechBrief'
import { ZomakarbPage, DelhiPolicePage, BhashiniPage, MbclPage, VenturesPage } from './pages'

const HOME_TITLE = document.title
const HOME_DESCRIPTION = document.querySelector('meta[name=description]')?.content ?? ''

function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const from = useRef(null)
  useEffect(() => {
    if (pathname === '/') {
      document.title = HOME_TITLE
      document.querySelector('meta[name=description]')?.setAttribute('content', HOME_DESCRIPTION)
    }
    // Within a page we glide to the place; a different page opens there directly.
    const glide = from.current === pathname
    from.current = pathname
    if (!hash) {
      scrollToPlace(0, { glide })
      return
    }
    // One frame lets a newly opened page lay itself out first.
    const id = requestAnimationFrame(() => {
      const place = document.getElementById(hash.slice(1))
      if (place) scrollToPlace(place, { glide })
    })
    return () => cancelAnimationFrame(id)
  }, [pathname, hash, key])
  return null
}

function NotFound() {
  return (
    <main id="main" style={{ minHeight: '100vh', display: 'grid', alignContent: 'center', justifyItems: 'start', gap: '1.5rem', padding: 'var(--gutter)' }}>
      <h1>There is nothing at this address.</h1>
      <Link className="button" to="/">Go to the home page</Link>
    </main>
  )
}

export default function App() {
  useLayoutEffect(startSmoothScroll, [])
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <a className="skip" href="#main">Skip to content</a>
      <PortalProvider>
      <ScrollManager />
      <Nav />
      <Routes>
        <Route path="/" element={<Voyage />} />
        <Route path="/zomakarb" element={<ZomakarbPage />} />
        <Route path="/delhi-police" element={<DelhiPolicePage />} />
        <Route path="/bhashini" element={<BhashiniPage />} />
        <Route path="/mbcl" element={<MbclPage />} />
        <Route path="/ventures" element={<VenturesPage />} />
        <Route path="/tech-brief" element={<TechBrief />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </PortalProvider>
    </BrowserRouter>
  )
}
