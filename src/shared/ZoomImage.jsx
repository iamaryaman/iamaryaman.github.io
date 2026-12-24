import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { prefersStill, holdScroll, releaseScroll } from './smooth'
import './portal.css'

const EASE = 'cubic-bezier(.72,0,.18,1)'

// A photo that enlarges from its place on the page to fill the screen.
export default function ZoomImage({ src, alt, position = '50% 50%', className = '' }) {
  const print = useRef(null)
  const small = useRef(null)
  const dialog = useRef(null)
  const large = useRef(null)
  const shade = useRef(null)
  const [open, setOpen] = useState(false)

  const move = (backwards) => {
    const r = print.current.getBoundingClientRect()
    const rim = parseFloat(getComputedStyle(print.current).getPropertyValue('--rim')) || 12
    const { naturalWidth: w, naturalHeight: h } = small.current
    const k = Math.min((innerWidth * 0.94 - 2 * rim) / w, (innerHeight * 0.92 - 2 * rim) / h)
    const [fw, fh] = [w * k + 2 * rim, h * k + 2 * rim]
    large.current.style.padding = `${rim}px`
    const here = { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` }
    const full = { left: `${(innerWidth - fw) / 2}px`, top: `${(innerHeight - fh) / 2}px`, width: `${fw}px`, height: `${fh}px` }
    const timing = { duration: prefersStill() ? 0 : 700, easing: EASE, fill: 'both' }
    shade.current.animate([{ opacity: backwards ? 1 : 0 }, { opacity: backwards ? 0 : 1 }], timing)
    return large.current.animate(backwards ? [full, here] : [here, full], timing).finished
  }

  const enlarge = () => {
    flushSync(() => setOpen(true))
    holdScroll()
    dialog.current.showModal()
    print.current.style.visibility = 'hidden'
    move(false)
  }

  const shrink = async (e) => {
    e?.preventDefault()
    await move(true)
    print.current.style.visibility = ''
    dialog.current.close()
    releaseScroll()
    setOpen(false)
  }

  return (
    <>
      <button ref={print} type="button" className={`zoom ${className}`} onClick={enlarge} aria-label={`Enlarge photo: ${alt}`}>
        <span className="zoom-window"><img ref={small} src={src} alt={alt} style={{ objectPosition: position }} /></span>
      </button>
      {open && (
        <dialog ref={dialog} className="zoom-view" onCancel={shrink} onClick={shrink} aria-label={alt}>
          <div className="zoom-shade" ref={shade} />
          <img ref={large} src={src} alt={alt} style={{ objectPosition: position }} />
          <button type="button" className="button"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" /></svg>Close</button>
        </dialog>
      )}
    </>
  )
}
