import { useState } from 'react'
import { Link } from 'react-router-dom'
import DetailPage from './DetailPage'
import { Intro } from './parts'
import { AREAS, briefs, techIndex, alsoWorkWith } from '../content/tech'

export default function TechBrief() {
  const [area, setArea] = useState('All')
  const shown = area === 'All' ? techIndex : techIndex.filter((t) => t.area === area)
  return (
    <DetailPage path="/tech-brief" small="The full" big="Tech Brief"
      title="Tech Brief" description="What Aryaman Sharma has built, how each system works, and where every technology was used.">
      <Intro facts={[['Systems', String(briefs.length)], ['Technologies', String(techIndex.length)], ['Areas', AREAS]]}>What I have built, how each system works, and where every technology was used.</Intro>
      <section className="brief-part">
        <h2 className="section-title">System by system</h2>
        {briefs.map((b) => (
          <article className="brief" id={b.id} key={b.id}>
            <div className="brief-head">
              <h3>{b.name}</h3>
              <Link className="text-link" to={b.path}>Read the story</Link>
            </div>
            <div>
              <p className="lead">{b.problem}</p>
              {b.flow && <ol className="flow" aria-label="How data moves">{b.flow.map((f) => <li key={f}>{f}</li>)}</ol>}
              <dl className="parts">
                {b.parts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <ul className="brief-tech" aria-label="Technologies">{b.tech.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </article>
        ))}
      </section>

      <section className="brief-part" id="index">
        <h2 className="section-title">Every technology, and where I used it</h2>
        <div className="filters" role="group" aria-label="Filter by area">
          {['All', ...AREAS].map((a) => (
            <button key={a} aria-pressed={area === a} onClick={() => setArea(a)}>{a}</button>
          ))}
        </div>
        <table className="tech-table">
          <thead><tr><th scope="col">Technology</th><th scope="col">Used in</th></tr></thead>
          <tbody>
            {shown.map((t) => (
              <tr key={t.name}>
                <th scope="row">{t.name}</th>
                <td>{t.used.map((u) => <a key={u.id} href={`#${u.id}`}>{u.name}</a>)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="brief-part">
        <h2 className="section-title">Also work with</h2>
        <dl className="parts also">
          {Object.entries(alsoWorkWith).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.join(', ')}</dd></div>)}
        </dl>
      </section>
    </DetailPage>
  )
}
