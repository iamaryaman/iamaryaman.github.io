import { useEffect, useId, useRef, useState } from 'react'
import './glass.css'

const RADIUS = 36
const RIM = 54 // how far in from the edge the glass bends light

// Paints how a slab with rounded, curved edges would push each point behind it.
// Red carries the horizontal push and green the vertical, with grey as none.
function lensMap(w, h) {
  const s = 0.5
  const c = document.createElement('canvas')
  c.width = Math.max(1, Math.round(w * s))
  c.height = Math.max(1, Math.round(h * s))
  const ctx = c.getContext('2d')
  const img = ctx.createImageData(c.width, c.height)
  const hx = w / 2 - RADIUS
  const hy = h / 2 - RADIUS
  for (let j = 0, i = 0; j < c.height; j++) {
    for (let k = 0; k < c.width; k++, i += 4) {
      const x = (k + 0.5) / s - w / 2
      const y = (j + 0.5) / s - h / 2
      const qx = Math.abs(x) - hx
      const qy = Math.abs(y) - hy
      const ox = Math.max(qx, 0)
      const oy = Math.max(qy, 0)
      const out = Math.hypot(ox, oy)
      const depth = RADIUS - (out + Math.min(Math.max(qx, qy), 0))
      let nx = out ? ox / out : qx > qy ? 1 : 0
      let ny = out ? oy / out : qx > qy ? 0 : 1
      nx *= Math.sign(x)
      ny *= Math.sign(y)
      const bend = depth < RIM ? (1 - Math.max(depth, 0) / RIM) ** 2.2 : 0
      img.data[i] = 128 - nx * bend * 127
      img.data[i + 1] = 128 - ny * bend * 127
      img.data[i + 2] = 128
      img.data[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  return c.toDataURL()
}

// Only Chromium can bend a backdrop through an SVG filter. Other browsers get
// the same slab with a plain frosted backdrop.
const bends = typeof window !== 'undefined' && 'chrome' in window && CSS.supports('backdrop-filter', 'url(#a)')

export default function Glass({ className = '', children }) {
  const el = useRef(null)
  const id = `glass-${useId().replace(/:/g, '')}`
  const [lens, setLens] = useState(null)

  useEffect(() => {
    const node = el.current
    const onMove = (e) => {
      const r = node.getBoundingClientRect()
      node.style.setProperty('--lx', `${e.clientX - r.left}px`)
      node.style.setProperty('--ly', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    let ro
    if (bends) {
      ro = new ResizeObserver(() => {
        const w = node.offsetWidth
        const h = node.offsetHeight
        setLens((old) => (old && old.w === w && old.h === h ? old : { w, h, map: lensMap(w, h) }))
      })
      ro.observe(node)
    }
    return () => {
      window.removeEventListener('pointermove', onMove)
      ro?.disconnect()
    }
  }, [])

  const backdropFilter = lens ? `blur(2.5px) url(#${id}) saturate(1.35)` : undefined
  return (
    <div ref={el} className={`glass ${className}`} style={{ borderRadius: RADIUS, backdropFilter }}>
      {lens && (
        <svg className="glass-lens" aria-hidden="true">
          <filter id={id} filterUnits="userSpaceOnUse" x="0" y="0" width={lens.w} height={lens.h} colorInterpolationFilters="sRGB">
            <feImage href={lens.map} x="0" y="0" width={lens.w} height={lens.h} preserveAspectRatio="none" result="lens" />
            <feDisplacementMap in="SourceGraphic" in2="lens" scale="110" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      )}
      {children}
    </div>
  )
}
