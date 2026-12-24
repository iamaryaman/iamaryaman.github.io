import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV, RESUME_URL, covers } from '../content/site'
import { holdScroll, releaseScroll } from './smooth'
import './nav.css'

const SIGNATURE = 'M187.057 208.797C213.943 129.79 256.557 -49.703 265.057 16.297C273.557 82.297 264.781 284.493 280.057 249.797C295.334 215.101 161.639 103.864 19.5572 154.797L535.557 7.79701C535.557 7.79701 82.5572 246.797 31.5572 286.797C-19.4429 326.797 3.17998 324.322 42.0572 304.797C179.94 221.474 174.196 238.95 125.557 299.797C135.594 286.42 141.251 279.827 151.557 274.797C135.503 323.048 145.34 315.912 181.557 269.297C177.185 356.823 148.335 392.187 68.0571 440.297C64.8338 399.484 128.87 344.131 221.057 281.797C275.453 256.282 284.467 257.876 272.057 281.797C436.797 244.18 519.054 209.796 659.557 140.297'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [onPaper, setOnPaper] = useState(false)
  const [away, setAway] = useState(false)
  const { pathname, hash } = useLocation()

  // The pill never moves; past the photo it takes the page's own colours.
  // The signature shows at the top of a page, and fades before text can slide under it.
  useEffect(() => {
    const look = () => {
      setAway(window.scrollY > 90)
      const paper = document.querySelector('.page-body')?.getBoundingClientRect()
      setOnPaper(!!paper && paper.top < 48 && paper.bottom > 48)
    }
    look()
    window.addEventListener('scroll', look, { passive: true })
    window.addEventListener('resize', look)
    return () => {
      window.removeEventListener('scroll', look)
      window.removeEventListener('resize', look)
    }
  }, [pathname])

  useEffect(() => setOpen(false), [pathname, hash])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    holdScroll()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      releaseScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const theme = covers[pathname]?.theme
  return (
    <header style={theme && { '--nav-paper': theme.paper, '--nav-ink': theme.ink }} className={`nav ${open ? 'nav-open' : onPaper ? 'nav-on-paper' : ''} ${away && !open ? 'nav-away' : ''}`}>
      <Link to="/" className="nav-mark" aria-label="Aryaman Sharma, home">
        <svg viewBox="0 0 661 444" fill="none" aria-hidden="true"><path pathLength="1" d={SIGNATURE} /></svg>
      </Link>
      <button className="nav-toggle pane" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="nav-links" className="nav-links pane" aria-label="Main">
        {NAV.map((n) => (
          <Link key={n.to} to={n.to} aria-current={n.to === pathname ? 'page' : undefined} onClick={() => setOpen(false)}>
            {n.label}
          </Link>
        ))}
        <a className="nav-resume" href={RESUME_URL} target="_blank" rel="noopener noreferrer">Resume</a>
      </nav>
    </header>
  )
}
