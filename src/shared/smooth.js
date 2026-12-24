import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis = null

// One scroll engine for the whole site: wheel steps are eased into a single
// continuous glide, and every scroll-linked effect reads the same position.
export function startSmoothScroll() {
  if (prefersStill()) return () => {}
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis.destroy()
    lenis = null
  }
}

export const holdScroll = () => lenis?.stop()
export const releaseScroll = () => lenis?.start()

export function scrollToPlace(target, { glide = false } = {}) {
  if (lenis) {
    lenis.resize()
    lenis.scrollTo(target, glide ? { duration: 1.6, force: true } : { immediate: true, force: true })
  } else if (typeof target === 'number') window.scrollTo(0, target)
  else target.scrollIntoView()
}
