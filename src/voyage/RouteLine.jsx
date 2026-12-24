import { useEffect, useRef, useState } from 'react'

// The orange course is switched off while Aryaman decides on it. Set to true to bring it back.
const SHOW_COURSE = false

/** A point the course passes through: `x` across the screen, `at` down the chapter. */
export function Waypoint({ x, at = '50%' }) {
  if (!SHOW_COURSE) return null
  return <i className="waypoint" aria-hidden="true" style={{ left: `${x * 100}%`, top: at }} />
}

// The course: a faint line down the whole voyage, inked orange as far as you have sailed.
export default function RouteLine() {
  return SHOW_COURSE ? <Course /> : null
}

function Course() {
  const ref = useRef(null)
  const inked = useRef(null)
  const [course, setCourse] = useState({ w: 0, h: 0, d: '' })

  useEffect(() => {
    const host = ref.current.parentElement
    const plot = () => {
      const box = host.getBoundingClientRect()
      const pts = [...host.querySelectorAll('.waypoint')].map((n) => {
        const r = n.getBoundingClientRect()
        return [r.left - box.left, r.top - box.top]
      })
      const d = pts.reduce((path, [x, y], i) => {
        if (!i) return `M${x} ${y}`
        const [px, py] = pts[i - 1]
        const bend = (y - py) * 0.45
        return `${path} C${px} ${py + bend} ${x} ${y - bend} ${x} ${y}`
      }, '')
      setCourse({ w: box.width, h: box.height, d })
    }
    const ink = () => {
      const sailed = window.scrollY + window.innerHeight * 0.62
      inked.current.style.clipPath = `inset(0 0 ${Math.max(0, host.clientHeight - sailed)}px 0)`
    }
    const update = () => { plot(); ink() }
    const ro = new ResizeObserver(update)
    ro.observe(host)
    window.addEventListener('scroll', ink, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', ink)
      window.removeEventListener('resize', update)
    }
  }, [])

  const { w, h, d } = course
  return (
    <div className="route" ref={ref} aria-hidden="true">
      <svg width={w} height={h}><path d={d} /></svg>
      <svg width={w} height={h} ref={inked} className="route-ink"><path d={d} /></svg>
    </div>
  )
}
