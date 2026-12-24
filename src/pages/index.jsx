import { Link } from 'react-router-dom'
import DetailPage from './DetailPage'
import { Intro, Tiles, Photo, Block, Words, Caption, Credits, ProjectCase } from './parts'
import { delhiPolice, zomakarb, bhashini, alcontcitic, awards, patent } from '../content/experience'
import { company } from '../content/company'
import { projects, pick } from '../content/projects'
import trophy from '../../media/WINS.jpg'

const out = { target: '_blank', rel: 'noopener noreferrer' }

const System = ({ system: s, tone }) => (
  <Block title={s.name} note={s.full} tone={tone}>
    <p>{s.text}</p>
    {s.note && <p className="tile-strong">{s.note}</p>}
    {s.to && <Link className="text-link" to={s.to}>Read more about {s.name}</Link>}
  </Block>
)

export function ZomakarbPage() {
  const c = company
  return (
    <DetailPage path="/zomakarb" small="My startup," big="Zomakarb"
      title="Zomakarb AI Solutions" description="Zomakarb AI Solutions, the New Delhi engineering company co-founded by Aryaman Sharma: AI, systems, hardware and design for government and enterprise.">
      <Intro facts={[['Role', zomakarb.role], ['Since', 'October 2025'], ['Based in', 'New Delhi, India'], ['Clients and programmes', c.clients]]}>{c.statement}</Intro>
      <Tiles>
        <Photo src="/photos/prospectus.jpg" alt="The Zomakarb prospectus, open at the team page, held on the metro" at="50% 40%" />
        <Block title="Awards and honours" tone="accent">
          <dl className="honours">{c.honours.map((h) => <div key={h.name}><dt>{h.place}</dt><dd>{h.name}</dd></div>)}</dl>
        </Block>
      </Tiles>

      <Caption title={c.headline} big>{c.intro}</Caption>
      <dl className="rows">{c.services.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>

      <Caption title="Delhi Police" big id="delhi-police">{c.police.intro}</Caption>
      <Tiles>
        <Photo src="/covers/delhi-police.jpg" alt="The four founders with the Commissioner of Police, Delhi, holding their commendations" at="50% 60%" wide />
        {c.police.systems.map((s, i) => <System key={s.name} system={s} tone={i === 2 ? 'accent' : 'tint'} />)}
        <Words words={['300+ pages', '41 fields', '6.4 seconds']} tone="ink" foot="A complaint read and drafted, at the Economic Offences Wing" />
      </Tiles>
      <Caption title={c.police.eow.name} id="eow">{`${c.police.eow.full}. ${c.police.eow.text} ${c.police.eow.note}`}</Caption>
      <Tiles>
        <Photo src="/photos/eow-gate.jpg" alt="The Economic Offences Wing sign lit up at night" at="55% 50%" />
        <Photo src="/photos/eow-desk.jpg" alt="A tall stack of complaint files beside a computer" at="30% 60%" />
      </Tiles>

      <Caption title="Bhashini" big>{c.bhashini.intro}</Caption>
      <Tiles>
        <System system={c.bhashini.systems[0]} tone="accent" />
        <System system={c.bhashini.systems[1]} />
      </Tiles>

      <Caption title="Independent ventures" big>{c.ventures}</Caption>
      <Tiles>
        <Photo src="/covers/mbcl.jpg" alt="The black MBCL smart glasses prototype on a desk" at="58% 55%" />
        <System system={c.mbcl} />
        <Block title={<>{c.prahari.name} <span className="hindi-word" lang="hi">{c.prahari.hindi}</span></>} note={c.prahari.full} tone="ink" wide id="prahari">
          <p>{c.prahari.text}</p>
          <dl className="figures">{c.prahari.figures.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl>
          <p className="tile-strong">{c.prahari.note}</p>
        </Block>
        <System system={c.tavira} tone="accent" />
        <Photo src="/photos/tavira-call.jpg" alt="A laptop on a call at a café, beside two cups of coffee" at="50% 70%" />
      </Tiles>

      <Caption title="How we work" big />
      <Tiles>
        <Words words={c.steps.map(([k]) => k)} />
        <Block title="In that order"><ol className="steps">{c.steps.map(([k, v]) => <li key={k}><strong>{k}</strong> {v}</li>)}</ol></Block>
        <Photo src="/photos/founding-four.jpg" alt="The four founders of Zomakarb, photographed on a digital camera" at="50% 88%" wide />
      </Tiles>
      <ul className="more" aria-label="What we have built">
        {pick('mbcl', 'soochna-sahayak', 'speak4cv', 'odr', 'ondc').map((p) => (
          <li key={p.slug}><Link to={`${p.path}#${p.slug}`}><img src={p.image} alt="" loading="lazy" /><strong>{p.name}</strong><span>{p.events[0]}</span></Link></li>
        ))}
      </ul>

      <Credits label="The architects" names={c.team.names} title="Company information" text={`${c.team.text} ${c.close}`}>
        <a className="button button-zomakarb" href={zomakarb.site} {...out}><span>Visit Zomakarb</span></a>
        <a className="button" href={`mailto:${c.email}`}>Email us</a>
      </Credits>
    </DetailPage>
  )
}

export function DelhiPolicePage() {
  const [built, ai, honour] = delhiPolice.points
  return (
    <DetailPage path="/delhi-police" big="Delhi Police"
      title="Delhi Police" description="Aryaman Sharma's work as SDE Intern at Delhi Police Headquarters, Tech and PI.">
      <Intro facts={[['Role', delhiPolice.role], ['Unit', delhiPolice.unit], ['When', delhiPolice.period], ['Worked with', delhiPolice.tech]]}>{built}</Intro>
      <Tiles>
        <Photo src="/covers/plaque.jpg" alt="The Delhi Police Summer Internship Programme 2026 plaque in its blue velvet box" />
        <Block title="Commendation" tone="accent"><p className="large">{honour}</p></Block>
      </Tiles>
      <Caption title="Behind the systems">{ai}</Caption>
      <Tiles>
        <Photo src="/photos/eow-gate.jpg" alt="The Economic Offences Wing of Delhi Police at night" at="55% 60%" wide />
        <Words words={['CP Jan Sunwai', 'CP Secretariat', 'EOW', 'Tatpar']} tone="ink" />
        <Photo src="/photos/eow-desk.jpg" alt="A tall stack of complaint files beside a computer" at="30% 60%" />
      </Tiles>
      <Credits label="Organisation" names={[delhiPolice.org]} title="What came next" text={delhiPolice.continued}>
        <Link className="button" to="/zomakarb#delhi-police">See each system</Link>
        <Link className="text-link" to="/tech-brief#delhi-police">Read the technical brief</Link>
      </Credits>
    </DetailPage>
  )
}

export function BhashiniPage() {
  const [soochna, cv] = pick('soochna-sahayak', 'speak4cv')
  return (
    <DetailPage path="/bhashini" small="Voices of" big="Bhashini" hindi="भाषिणी"
      title="Bhashini" description="Soochna Sahayak and Speak4CV, two multilingual voice products built on Bhashini.">
      <Intro facts={[['Programme', ['Digital India Bhashini Division', 'Under MeitY']], ['Products', ['Soochna Sahayak', 'Speak4CV']], ['Built by', 'Zomakarb']]}>{bhashini.intro}</Intro>
      <Tiles>
        {[awards.leap, awards.velocity].map((a, i) => <Words key={a.name} words={a.place.split(/ (?=Up|5)/)} tone={i ? 'tint' : 'accent'} foot={a.name} />)}
      </Tiles>
      <ProjectCase project={soochna} photo={false} />
      <ProjectCase project={cv} photo={false} flip />
    </DetailPage>
  )
}

export function MbclPage() {
  const p = projects.mbcl
  return (
    <DetailPage path="/mbcl" small="Smart glasses," big="MBCL"
      title="MBCL smart glasses" description="Mahila Bachao Chashma Lagao: smart glasses that gather evidence and call for help.">
      <Intro facts={[['Stands for', 'Mahila Bachao Chashma Lagao'], ['Designed at', 'Zomakarb'], ['Status', 'Phase 3 prototype'], ['Shown at', p.events]]}>{p.aboutText[0].text}</Intro>
      <Tiles>
        <Photo src={trophy} alt="The Smart Delhi Ideathon 2025 trophy on a desk in front of the stage" at="50% 70%" />
        <Words words={['3rd', 'place']} foot={`${awards.sdi.name}. ${awards.sdi.text}`} />
      </Tiles>
      <ProjectCase project={p} heading={false} flip />
      <Caption title="Patent">{patent}</Caption>
    </DetailPage>
  )
}

export function VenturesPage() {
  const all = pick('odr', 'ondc', 'astra', 'dramas', 'formula-solar', 'tavira')
  return (
    <DetailPage path="/ventures" small="And the" big="Other Ventures"
      title="Other ventures" description="ODR, ONDC, ASTra, DRAMAS, Formula Solar, Tavira Jewels and earlier work at Alcontcitic.">
      <Intro facts={[['Projects', all.map((p) => p.name)], ['Earlier work', alcontcitic.org]]}>These are all the opportunities that I have gotten to bring out the best of my work.</Intro>
      {all.map((p, i) => <ProjectCase key={p.slug} project={p} flip={i % 2 === 1} />)}
      <Caption title={alcontcitic.org} big id="alcontcitic">{`${alcontcitic.role}, ${alcontcitic.unit}. ${alcontcitic.period}.`}</Caption>
      <Tiles>
        {alcontcitic.points.map((t, i) => <Block key={t} title={i ? 'Data and strategy' : 'Websites'} tone={i ? 'accent' : 'tint'}><p>{t}</p>{!i && <a className="text-link" href={alcontcitic.site} {...out}>Visit alcontcitic.com</a>}</Block>)}
      </Tiles>
    </DetailPage>
  )
}
