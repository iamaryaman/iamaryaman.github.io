import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { prefersStill } from './smooth'
import './count.css'

// An odometer: rolls 0, 1, 2 and so on, and stops at `to`.
export default function Count({ to, suffix = '' }) {
  const box = useRef(null)

  useLayoutEffect(() => {
    if (prefersStill()) return
    const [reel, mark] = box.current.children
    const step = gsap.utils.clamp(0.1, 0.36, 1.6 / to)
    const ctx = gsap.context(() => {
      gsap.set(reel.firstChild, { y: 0, yPercent: 0 })
      if (mark) gsap.set(mark, { opacity: 0 })
    })
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      seen.disconnect()
      ctx.add(() => {
        const tl = gsap.timeline({ delay: 0.25 })
        for (let n = 1; n <= to; n++) tl.to(reel.firstChild, { yPercent: (-100 * n) / (to + 1), duration: step, ease: 'power2.inOut' })
        if (mark) tl.to(mark, { opacity: 1, duration: 0.3 })
      })
    }, { rootMargin: '0px 0px -12% 0px' })
    seen.observe(box.current)
    return () => { seen.disconnect(); ctx.revert() }
  }, [to])

  return (
    <>
      <span className="sr-only">{to}{suffix}</span>
      <span className="count" ref={box} aria-hidden="true">
        <span className="count-window">
          <span className="count-reel" style={{ transform: `translateY(${(-100 * to) / (to + 1)}%)` }}>
            {Array.from({ length: to + 1 }, (_, n) => <span key={n}>{n}</span>)}
          </span>
        </span>
        {suffix && <span>{suffix}</span>}
      </span>
    </>
  )
}
