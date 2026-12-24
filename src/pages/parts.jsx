import { Link } from 'react-router-dom'
import Reveal from '../shared/Reveal'
import ZoomImage from '../shared/ZoomImage'
import { techFor } from '../content/tech'

const out = { target: '_blank', rel: 'noopener noreferrer' }

/** The opening: a narrow column of facts, then one large statement. */
export function Intro({ facts, children }) {
  return (
    <section className="intro">
      <dl className="facts-column">
        {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{[v].flat().map((x) => <span key={x}>{x}</span>)}</dd></div>)}
      </dl>
      <Reveal className="intro-text"><p className="statement" data-lines>{children}</p></Reveal>
    </section>
  )
}

/** A wall of rounded tiles. Each child takes half the width unless it is `wide`. */
export const Tiles = ({ children }) => <Reveal className="tiles">{children}</Reveal>

export function Photo({ src, alt, at, wide, inset }) {
  return (
    <div className={`tile tile-photo ${wide ? 'tile-wide' : ''} ${inset ? 'tile-inset' : ''}`} data-rise>
      <ZoomImage src={src} alt={alt} position={at} />
    </div>
  )
}

export function Block({ title, note, children, tone = 'tint', wide, id }) {
  return (
    <section className={`tile tile-block tone-${tone} ${wide ? 'tile-wide' : ''}`} id={id} data-rise>
      <div>{title && <h3>{title}</h3>}{note && <p className="tile-note">{note}</p>}</div>
      <div className="tile-text">{children}</div>
    </section>
  )
}

/** Huge condensed words filling a tile. */
export function Words({ words, tone = 'accent', wide, foot }) {
  return (
    <div className={`tile tile-words tone-${tone} ${wide ? 'tile-wide' : ''}`} data-rise>
      <p>{words.map((w) => <span key={w}>{w}</span>)}</p>
      {foot && <small>{foot}</small>}
    </div>
  )
}

/** The line of small type between two rows of tiles. */
export function Caption({ title, children, id, big }) {
  return (
    <Reveal as="header" className={`caption ${big ? 'caption-big' : ''}`} id={id}>
      <h2 data-lines>{title}</h2>
      {children && <p data-lines>{children}</p>}
    </Reveal>
  )
}

/** The close: names on the left, what it was about on the right. */
export function Credits({ label, names, title, text, children }) {
  return (
    <section className="credits">
      <dl className="facts-column"><div><dt>{label}</dt><dd>{names.map((n) => <span key={n}>{n}</span>)}</dd></div></dl>
      <h2>{title}</h2>
      <div><p>{text}</p><div className="links">{children}</div></div>
    </section>
  )
}

export function ProjectCase({ project: p, heading = true, photo = true, flip = false }) {
  const [intro, ...rest] = p.aboutText
  const quote = rest.find((b) => b.type === 'quote')
  const row = rest.find((b) => b.type === 'row')
  const tech = techFor(p.slug)
  const links = [
    p.websiteUrl && ['Visit website', p.websiteUrl],
    p.videoUrl && ['Watch the video', p.videoUrl],
    p.githubUrl && ['Read the code', p.githubUrl],
  ].filter(Boolean)
  const picture = photo && <Photo key="photo" src={p.image} alt={`${p.name} project photo`} inset />
  const story = <Block key="story" title={quote.header} tone={flip ? 'ink' : 'accent'} wide={!photo}><p className="large">{quote.text}</p></Block>
  return (
    <article className="case" id={p.slug}>
      {heading && <Caption title={p.name} big>{intro.text}</Caption>}
      <Tiles>
        {flip ? [story, picture] : [picture, story]}
        {row.columns.map((c) => <Block key={c.header} title={c.header}><p>{c.text}</p></Block>)}
      </Tiles>
      <section className="case-end">
        <dl className="facts-column">
          <div><dt>Made for</dt><dd><span>{p.clientName}</span></dd></div>
          <div><dt>Shown at</dt><dd>{p.events.map((e) => <span key={e}>{e}</span>)}</dd></div>
        </dl>
        <div>
          <p className="case-tech">{tech.join(', ')}</p>
          <div className="links">
            {links.map(([label, href]) => <a key={label} className="button" href={href} {...out}>{label}</a>)}
            <Link className="text-link" to={`/tech-brief#${p.slug}`}>Read the technical brief</Link>
          </div>
        </div>
      </section>
    </article>
  )
}
