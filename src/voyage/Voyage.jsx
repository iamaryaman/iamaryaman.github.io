import { Link } from 'react-router-dom'
import Sea, { SeaMark } from './Sea'
import Depths from './Depths'
import RouteLine, { Waypoint } from './RouteLine'
import Name from '../shared/Name'
import PhotoStrip from '../shared/PhotoStrip'
import { ExpandLink } from '../shared/Portal'
import Reveal from '../shared/Reveal'
import Count from '../shared/Count'
import Contact from '../shared/Contact'
import TextType from '../shared/TextType'
import { hero, about, quote, SOCIAL_LINKS } from '../content/site'
import { delhiPolice, zomakarb, bhashini, awards } from '../content/experience'
import { projects } from '../content/projects'
import trophy from '../../media/WINS.jpg'
import './voyage.css'

function Hero() {
  return (
    <section className="hero chapter">
      <SeaMark at="50%" boat={0.52} zoom={1.12} />
      <Waypoint x={0.52} at="78%" />
      <Reveal className="hero-left">
        <Name as="h1" small="Aryaman" big="Sharma" />
        <p className="hero-role" data-rise>
          <span className="sr-only">Designer, founder, engineer and developer</span>
          <span aria-hidden="true"><TextType as="span" text={hero.roles} pauseDuration={3000} typingSpeed={60} deletingSpeed={30} /></span>
        </p>
      </Reveal>
      <Reveal className="hero-right">
        <p data-lines>{hero.intro}</p>
        <Link className="button" to="/#about" data-rise>Explore</Link>
        <p className="hero-note" data-lines>Taking up projects</p>
      </Reveal>
    </section>
  )
}

function About() {
  return (
    <section className="about chapter" id="about">
      <SeaMark at="30%" boat={0.64} zoom={1.35} dim={0.38} />
      <SeaMark at="85%" boat={0.74} zoom={1.4} dim={0.42} />
      <Waypoint x={0.66} at="22%" />
      <Waypoint x={0.38} at="88%" />
      <Reveal><p className="about-statement" data-lines>{about.statement}</p></Reveal>
      <Reveal as="dl" className="facts">
        {about.facts.map((f) => (
          <div key={f.label}>
            {f.count ? <dt><Count to={f.count} suffix={f.suffix} /></dt> : <dt data-lines>{f.value}</dt>}
            <dd data-lines>{f.label}</dd>
          </div>
        ))}
      </Reveal>
    </section>
  )
}

function Quote() {
  return (
    <Reveal as="section" className="chapter quote">
      <blockquote data-lines>{quote}</blockquote>
    </Reveal>
  )
}

function Zomakarb() {
  const [who, made, police] = zomakarb.story
  return (
    <section className="chapter story" id="zomakarb">
      <SeaMark at="45%" boat={0.82} zoom={1.6} dim={0.44} />
      <SeaMark at="82%" boat={0.82} zoom={1.6} dim={0.42} dusk={0.2} />
      <Waypoint x={0.6} at="22%" />
      <Waypoint x={0.57} at="80%" />
      <Reveal className="chapter-text">
        <Name small="My startup," big="Zomakarb" />
        <p className="chapter-role" data-lines>{zomakarb.role}, {zomakarb.period}</p>
        <p data-lines>{who}</p>
        <p data-lines>{made}</p>
        <dl className="results">
          {zomakarb.results.map((a) => (
            <div key={a.name}><dt data-lines>{a.place}</dt><dd data-lines>{a.name}</dd></div>
          ))}
        </dl>
        <p data-lines>{police}</p>
        <div className="button-row" data-rise>
          <a className="button button-zomakarb" href={zomakarb.site} target="_blank" rel="noopener noreferrer"><span>Visit Zomakarb</span></a>
          <ExpandLink className="button button-glass" to="/zomakarb">Learn More</ExpandLink>
        </div>
      </Reveal>
    </section>
  )
}

const PLAQUE = { src: '/covers/plaque.jpg', alt: 'The Delhi Police Summer Internship Programme 2026 plaque in its blue velvet box', position: '50% 70%' }

function DelhiPolice() {
  const [built, ai, honour] = delhiPolice.points
  return (
    <section className="chapter story" id="delhi-police">
      <SeaMark at="42%" boat={0.82} zoom={1.6} dusk={0.85} dim={0.3} />
      <SeaMark at="85%" boat={0.82} zoom={1.6} dusk={1} dim={0.24} />
      <Waypoint x={0.6} at="25%" />
      <Waypoint x={0.58} at="80%" />
      <Reveal className="chapter-text">
        <Name big="Delhi Police" />
        <p className="chapter-role" data-lines>{delhiPolice.role}, {delhiPolice.unit}<br />{delhiPolice.period}</p>
        <p className="chapter-lead" data-lines>{built}</p>
        <p data-lines>{ai}</p>
        <div className="honour">
          <div data-rise><PhotoStrip shots={[PLAQUE]} /></div>
          <div>
            <p data-lines>{honour}</p>
            <ExpandLink className="button button-glass" to="/delhi-police" data-rise>See the Delhi Police work</ExpandLink>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

const SHOTS = [
  { src: trophy, alt: 'The Smart Delhi Ideathon 2025 trophy on a desk in front of the stage', position: '50% 66%' },
  { src: '/covers/ventures.jpg', alt: 'Aryaman presenting at a podium at the Smart India Hackathon', position: '8% 50%' },
  { src: projects.mbcl.image, alt: 'Aryaman with the MBCL smart glasses prototype', position: '50% 78%' },
]

// Here the sea loses focus and the light comes up behind the award and the glasses.
// The boat sails off and does not return: the light carries the rest of the page.
function AwardAndMbcl() {
  const mbcl = projects.mbcl
  return (
    <section className="chapter win" id="mbcl">
      <SeaMark at="8%" boat={0.82} zoom={1.6} dusk={1} dim={0.2} />
      <SeaMark at="32%" boat={0.82} zoom={1.6} dusk={1} dim={0.2} blur={1} />
      <SeaMark at="74%" boat={0.82} zoom={1.6} dusk={1} dim={0.2} blur={1} deep={0.88} />
      <Waypoint x={0.45} at="24%" />
      <Waypoint x={0.57} at="78%" />
      <PhotoStrip shots={SHOTS} />
      <Reveal className="win-text win-award">
        <Name small={awards.sdi.name} big="3rd place" />
        <p data-lines>{awards.sdi.text}</p>
      </Reveal>
      <Reveal className="win-text win-glasses">
        <Name small="The glasses behind it," big="MBCL" />
        <p data-lines>{mbcl.aboutText[0].text}</p>
        <ExpandLink className="button button-glass" to="/mbcl" data-rise>See how MBCL works</ExpandLink>
      </Reveal>
    </section>
  )
}

function Bhashini() {
  return (
    <section className="chapter voices" id="bhashini">
      <SeaMark at="30%" boat={0.82} zoom={1.6} dusk={1} blur={1} deep={1} />
      <Reveal className="voices-head"><Name small="Voices of" big="Bhashini" hindi="भाषिणी" /></Reveal>
      <Reveal className="voices-body">
        <p className="voices-intro" data-lines>{bhashini.intro}</p>
        {bhashini.products.map((p) => (
          <div key={p.name}>
            <h3 data-lines>{p.name}</h3>
            <p data-lines>{p.text}</p>
            <p className="voices-award" data-lines>{awards[p.award].place}, {awards[p.award].name}</p>
          </div>
        ))}
      </Reveal>
      <ExpandLink className="button button-glass" to="/bhashini">See the Bhashini work</ExpandLink>
    </section>
  )
}

function Surface() {
  return (
    <footer className="surface chapter" id="contact">
      <Waypoint x={0.6} at="14%" />
      <Reveal><Name small="Shall we" big="build together?" /></Reveal>
      <Contact />
      <div className="surface-end">
        <span>Foundation for innovation in technology</span>
        <ul>
          {SOCIAL_LINKS.map((l) => (
            <li key={l.label}><a href={l.href} {...(l.external && { target: '_blank', rel: 'noopener noreferrer' })}>{l.label}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

export default function Voyage() {
  return (
    <>
      <Sea />
      <main className="voyage" id="main">
        <RouteLine />
        <Hero />
        <About />
        <Quote />
        <Zomakarb />
        <DelhiPolice />
        <AwardAndMbcl />
        <Bhashini />
        <Depths />
        <Surface />
      </main>
    </>
  )
}
