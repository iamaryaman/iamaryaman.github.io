import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { covers } from '../content/site'
import { prefersStill, holdScroll, releaseScroll } from './smooth'
import '../pages/pages.css'
import './portal.css'

const PortalContext = createContext(null)
const EASE = 'cubic-bezier(.72,0,.18,1)'
const frame = () => new Promise(requestAnimationFrame)

/** The photo at the top of a page, and in the transition into it. */
export function Scene({ path }) {
  const cover = covers[path]
  return (
    <div className="scene" aria-hidden="true">
      {cover && <img src={cover.src} alt="" style={{ objectPosition: cover.at }} />}
    </div>
  )
}

const ready = (path) => {
  if (covers[path]) new Image().src = covers[path].src
}

// Moving to a page: a window onto its photo opens where you clicked, grows to
// fill the screen, then settles into the framed photo at the top of the page.
export function PortalProvider({ children }) {
  const [trip, setTrip] = useState(null)
  const el = useRef(null)
  const navigate = useNavigate()

  const depart = useCallback((to, from) => {
    const r = from.getBoundingClientRect()
    setTrip({ to, rect: [r.top, innerWidth - r.right, innerHeight - r.bottom, r.left] })
  }, [])

  useLayoutEffect(() => {
    if (!trip) return
    let live = true
    const portal = el.current
    const run = async () => {
      holdScroll()
      const [t, r, b, l] = trip.rect.map((v) => Math.max(0, v))
      portal.firstChild.animate([{ transform: 'scale(1.16)' }, { transform: 'none' }], { duration: 900, easing: EASE })
      await portal.animate(
        [{ clipPath: `inset(${t}px ${r}px ${b}px ${l}px)`, opacity: 0.4 }, { opacity: 1, offset: 0.25 }, { clipPath: 'inset(0px 0px 0px 0px)', opacity: 1 }],
        { duration: 900, easing: EASE, fill: 'forwards' },
      ).finished
      if (!live) return
      navigate(trip.to)
      await frame()
      await frame()
      await portal.animate([{ clipPath: 'inset(0px round 0px)' }, { clipPath: 'inset(7px round 10px)' }], { duration: 450, easing: EASE, fill: 'forwards' }).finished
      await portal.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }).finished
      releaseScroll()
      if (live) setTrip(null)
    }
    run()
    return () => { live = false; releaseScroll() }
    // navigate is stable enough here: a trip must run exactly once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trip])

  return (
    <PortalContext.Provider value={depart}>
      {children}
      {trip && <div className="portal" ref={el}><Scene path={trip.to} /></div>}
    </PortalContext.Provider>
  )
}

/** A link to a page that opens with the enlarging transition. */
export function ExpandLink({ to, onClick, ...rest }) {
  const depart = useContext(PortalContext)
  return (
    <Link
      to={to}
      onPointerEnter={() => ready(to)}
      onFocus={() => ready(to)}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || prefersStill()) return
        e.preventDefault()
        depart(to, e.currentTarget)
      }}
      {...rest}
    />
  )
}
