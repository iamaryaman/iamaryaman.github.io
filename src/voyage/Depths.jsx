import { doors } from '../content/site'
import { ExpandLink } from '../shared/Portal'
import Name from '../shared/Name'
import Reveal from '../shared/Reveal'
import { SeaMark } from './Sea'
import { Waypoint } from './RouteLine'
import './depths.css'

// The five doors, among the drifting light. The light itself is in Sea.
export default function Depths() {
  return (
    <section className="depths" id="projects" aria-label="Projects">
      <SeaMark at="8%" boat={0.82} zoom={1.6} dusk={1} blur={1} deep={1} />
      <Waypoint x={0.5} at="4%" />
      <Waypoint x={0.62} at="48%" />
      <Waypoint x={0.46} at="78%" />
      <Waypoint x={0.5} at="100%" />
      <Reveal as="ul" className="doors">
        {doors.map((d) => (
          <li key={d.to}>
            <ExpandLink to={d.to}>
              <Name as="span" small={d.small} big={d.big} />
              <span className="door-note" data-lines>{d.note}</span>
            </ExpandLink>
          </li>
        ))}
      </Reveal>
    </section>
  )
}
