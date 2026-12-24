import { useEffect, useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Name from '../shared/Name'
import Reveal from '../shared/Reveal'
import { ExpandLink, Scene } from '../shared/Portal'
import { prefersStill } from '../shared/smooth'
import { covers, doors, SOCIAL_LINKS } from '../content/site'
import './pages.css'

gsap.registerPlugin(ScrollTrigger)

// Shared frame for every page off the main voyage: one framed photo filling the
// screen, a wall of tiles in that photo's colours, then the next page.
export default function DetailPage({ title, description, small, big, hindi, path, children }) {
  const head = useRef(null)

  useEffect(() => {
    document.title = `${title} | Aryaman Sharma`
    document.querySelector('meta[name=description]')?.setAttribute('content', description)
  }, [title, description])

  // The photo eases back as the page moves on.
  useLayoutEffect(() => {
    if (prefersStill()) return
    const ctx = gsap.context(() => {
      gsap.to(head.current, { scale: 0.92, ease: 'none', scrollTrigger: { trigger: head.current, start: 'top top', end: 'bottom top', scrub: true } })
    })
    return () => ctx.revert()
  }, [])

  const { theme, titleAt = '50%' } = covers[path] ?? {}
  const next = doors[(doors.findIndex((d) => d.to === path) + 1) % doors.length]
  return (
    <main className="page" id="main" style={theme && { '--paper': theme.paper, '--ink': theme.ink, '--soft': theme.soft, '--accent': theme.accent, '--tint': theme.tint }}>
      <header className="page-head" ref={head} style={{ '--title-at': titleAt }}>
        <Scene path={path} />
        {/* The whole photo is the trigger, so a low title still arrives at once. */}
        <Reveal className="page-front"><div className="page-title"><Name as="h1" small={small} big={big} hindi={hindi} /></div></Reveal>
      </header>
      <div className="page-body">{children}</div>
      <footer className="page-foot">
        <ExpandLink to={next.to} className="page-next" style={{ '--title-at': covers[next.to]?.titleAt ?? '50%' }}>
          <Scene path={next.to} />
          <span className="page-title"><small>Next</small><Name as="span" small={next.small} big={next.big} /></span>
        </ExpandLink>
        <ul>
          <li><Link to="/#contact">Contact</Link></li>
          {SOCIAL_LINKS.map((l) => (
            <li key={l.label}><a href={l.href} {...(l.external && { target: '_blank', rel: 'noopener noreferrer' })}>{l.label}</a></li>
          ))}
        </ul>
      </footer>
    </main>
  )
}
