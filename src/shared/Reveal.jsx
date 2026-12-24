import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { prefersStill } from './smooth'

gsap.registerPlugin(SplitText)

// Each line waits below its own lower edge, then rises into place.
const BELOW = { yPercent: 120, clipPath: 'polygon(-10% -150%, 110% -150%, 110% -20%, -10% -20%)' }
const PLACE = { yPercent: 0, clipPath: 'polygon(-10% -30%, 110% -30%, 110% 130%, -10% 130%)' }

const arrival = async () => {
  await document.fonts.ready
  // A page opened through the portal stays covered until the portal has faded.
  while (document.querySelector('.portal')) await new Promise((r) => setTimeout(r, 60))
}

/**
 * Brings its text in once, when it scrolls into view.
 * Mark plain text with `data-lines` (rises line by line) and anything else with `data-rise`.
 * A block that fits the screen arrives as a whole; a taller one arrives piece by piece.
 */
export default function Reveal({ as: Tag = 'div', children, ...rest }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    if (prefersStill()) return
    const root = ref.current
    const items = [...root.querySelectorAll('[data-lines], [data-rise]')]
    const whole = root.offsetHeight < window.innerHeight * 1.15
    let live = true

    const ctx = gsap.context(() => gsap.set(items, { opacity: 0 }))
    const show = (el, delay) => ctx.add(() => {
      if (!el.hasAttribute('data-lines')) {
        gsap.fromTo(el, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, delay, ease: 'power2.out', clearProps: 'opacity,transform' })
        return
      }
      const split = SplitText.create(el, { type: 'lines', aria: 'none' })
      gsap.set(el, { clearProps: 'opacity' })
      gsap.fromTo(split.lines, BELOW, {
        ...PLACE, duration: 1, delay, ease: 'power2.out',
        stagger: Math.min(0.15, 0.6 / split.lines.length),
        onComplete: () => split.revert(),
      })
    })

    const seen = new IntersectionObserver(async (entries) => {
      const now = entries.filter((e) => e.isIntersecting).map((e) => e.target)
      now.forEach((t) => seen.unobserve(t))
      if (!now.length) return
      await arrival()
      if (!live) return
      if (whole) items.forEach((el, i) => show(el, i * 0.09))
      else now.forEach((el) => show(el, 0))
    }, { rootMargin: `0px 0px -${whole ? 25 : 8}% 0px` })
    ;(whole ? [root] : items).forEach((t) => seen.observe(t))

    return () => { live = false; seen.disconnect(); ctx.revert() }
  }, [])

  return <Tag ref={ref} {...rest}>{children}</Tag>
}
