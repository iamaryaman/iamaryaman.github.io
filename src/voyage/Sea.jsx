import { useLayoutEffect, useRef } from 'react'
import { prefersStill } from '../shared/smooth'
import { FPS, POSES, SAILS } from './sails'
import './sea.css'

// Where things sit inside the footage, as fractions of the frame.
const WIDE = { src: '/voyage/sail.mp4', soft: '/voyage/sail-blur.mp4', deep: '/voyage/lens.mp4', left: 0, width: 1920, ratio: 16 / 9, boat: 0.58, horizon: 0.3 }
const TALL = { src: '/voyage/sail-mobile.mp4', soft: '/voyage/sail-blur-mobile.mp4', deep: '/voyage/lens-mobile.mp4', left: 574, width: 1080, ratio: 1, boat: 0.5, horizon: 0.3 }

const CALM = { boat: 0.5, zoom: 1.2, dusk: 0, night: 0, dim: 0, blur: 0, deep: 0 }
const KEYS = Object.keys(CALM)
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const smooth = (t) => t * t * (3 - 2 * t)

/**
 * A mark on the route. When its position reaches the middle of the screen the
 * sea is in exactly this state; between marks the state is blended.
 * `boat` is where the boat stands across the screen, 0 = left edge, 1 = right.
 * `blur` softens the sea, `deep` brings up the crystal light.
 */
export function SeaMark({ at = '50%', ...state }) {
  return <i className="sea-mark" aria-hidden="true" style={{ top: at }} data-sea={JSON.stringify({ ...CALM, ...state })} />
}

// A layer that cannot be seen is taken out of the picture so it costs nothing to draw.
const show = (el, opacity) => {
  el.style.opacity = opacity
  el.style.visibility = opacity < 0.004 ? 'hidden' : 'inherit'
}

// Starts a video as soon as it is needed, but stops it only once the page is at
// rest: pausing one mid-scroll makes Chrome drop to half frame rate for a second.
const setPlaying = (el, wanted, atRest) => {
  if (wanted && el.paused) el.play().catch(() => {})
  else if (!wanted && atRest && !el.paused) el.pause()
}

export default function Sea() {
  const root = useRef(null)
  const world = useRef(null)
  const sharp = useRef(null)
  const soft = useRef(null)
  const deep = useRef(null)
  const sails = useRef(null)
  const layers = useRef({})

  useLayoutEffect(() => {
    const still = prefersStill()
    const tallQuery = window.matchMedia('(max-aspect-ratio: 4/5)')
    const flares = deep.current.querySelector('video')
    let shot, base, marks, cur, raf, lastY = window.scrollY, rate = 1.4, restingFrames = 0
    const mouse = { x: 0, tx: 0 }

    const chooseShot = () => {
      shot = tallQuery.matches ? TALL : WIDE
      if (sharp.current.src.endsWith(shot.src)) return
      sharp.current.src = shot.src
      soft.current.src = shot.soft
      flares.src = shot.deep
    }

    const measure = () => {
      const vw = root.current.clientWidth
      const vh = root.current.clientHeight
      const h = Math.max(vh, vw / shot.ratio)
      base = { vw, vh, w: h * shot.ratio, h }
      world.current.style.width = `${base.w}px`
      world.current.style.height = `${base.h}px`
      marks = [...document.querySelectorAll('.sea-mark')]
        .map((m) => ({ y: m.getBoundingClientRect().top + window.scrollY - vh / 2, ...JSON.parse(m.dataset.sea) }))
        .sort((a, b) => a.y - b.y)
    }

    const target = (y) => {
      let i = 0
      while (i < marks.length - 1 && marks[i + 1].y <= y) i++
      const a = marks[i]
      const b = marks[i + 1]
      if (!b || y <= a.y) return a
      const t = smooth((y - a.y) / (b.y - a.y))
      return Object.fromEntries(KEYS.map((k) => [k, a[k] + (b[k] - a[k]) * t]))
    }

    const paint = () => {
      const { vw, vh, w, h } = base
      const W = w * cur.zoom
      const H = h * cur.zoom
      const x = clamp(cur.boat * vw - shot.boat * W + mouse.x, vw - W, 0)
      const y = clamp(0.36 * vh - shot.horizon * H, vh - H, 0)
      const l = layers.current
      world.current.style.transform = `translate3d(${x}px,${y}px,0) scale(${cur.zoom})`
      world.current.style.visibility = cur.deep > 0.995 ? 'hidden' : 'visible'
      show(soft.current, cur.blur)
      // The colour of the light falls on the sea, but white sails should still read
      // as white, so they are lifted back up, following the boat as it pitches.
      show(sails.current, (1 - cur.blur) * (0.16 - 0.08 * cur.dusk - 0.12 * cur.night))
      const [px, py, lean] = POSES[Math.round(sharp.current.currentTime * FPS) % POSES.length]
      sails.current.setAttribute('viewBox', `${shot.left} 0 ${shot.width} 1080`)
      sails.current.firstChild.setAttribute('transform', `translate(${px} ${py}) rotate(${lean})`)
      show(l.day, 1 - Math.max(cur.dusk, cur.night))
      show(l.dusk, cur.dusk * (1 - cur.night))
      show(l.night, cur.night)
      show(l.dim, cur.dim)
      show(deep.current, cur.deep)
      // The light settles into place as it arrives.
      deep.current.style.transform = `scale(${1.12 - 0.12 * cur.deep})`
    }

    const tick = () => {
      raf = requestAnimationFrame(tick)
      const y = window.scrollY
      const speed = Math.abs(y - lastY)
      lastY = y
      restingFrames = speed < 0.5 ? restingFrames + 1 : 0
      const goal = target(y)
      for (const k of KEYS) cur[k] = still ? goal[k] : cur[k] + (goal[k] - cur[k]) * 0.1
      mouse.x += (mouse.tx - mouse.x) * 0.05
      paint()

      if (still) return
      // Scrolling fills the sails: the water runs faster while the page moves.
      rate += (1.4 + Math.min(speed / 40, 1.2) - rate) * 0.06
      if (Math.abs(sharp.current.playbackRate - rate) > 0.12) sharp.current.playbackRate = rate
      const atRest = restingFrames > 90
      setPlaying(sharp.current, cur.deep < 0.99 && cur.blur < 0.99, atRest)
      setPlaying(soft.current, cur.deep < 0.99 && goal.blur + cur.blur > 0.01, atRest)
      // Blur starts before the deep does, which gives these a head start to load.
      setPlaying(flares, goal.blur + cur.deep > 0.02, atRest)
    }

    const onMouse = (e) => { mouse.tx = (e.clientX / window.innerWidth - 0.5) * -36 }
    const onResize = () => { chooseShot(); measure() }

    chooseShot()
    measure()
    cur = { ...target(window.scrollY) }
    tick()
    // Late fonts and images move the chapters, so the route is re-measured.
    const ro = new ResizeObserver(measure)
    ro.observe(document.querySelector('.voyage'))
    window.addEventListener('resize', onResize)
    if (!still && window.matchMedia('(hover: hover)').matches) window.addEventListener('mousemove', onMouse)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMouse)
    }
  }, [])

  const layer = (name) => (n) => { layers.current[name] = n }
  const clip = { muted: true, loop: true, playsInline: true }
  return (
    <div className="sea" ref={root} aria-hidden="true">
      <div className="sea-world" ref={world}>
        <video ref={sharp} poster="/voyage/sail-poster.jpg" preload="auto" {...clip} />
        <video ref={soft} className="sea-soft" preload="auto" {...clip} />
        <div className="sea-grade sea-day" ref={layer('day')} />
        <div className="sea-grade sea-dusk" ref={layer('dusk')} />
        <div className="sea-grade sea-night" ref={layer('night')} />
        <svg className="sea-sails" ref={sails} preserveAspectRatio="none">
          <g>{SAILS.map((s, i) => <polygon key={i} points={s.join(' ')} />)}</g>
        </svg>
      </div>
      <div className="sea-dim" ref={layer('dim')} />
      <div className="deep" ref={deep}>
        <video preload="metadata" {...clip} />
      </div>
      <div className="grain" />
    </div>
  )
}
