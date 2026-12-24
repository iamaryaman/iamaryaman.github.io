export default function TechList({ items, label = 'Built with' }) {
  return (
    <div className="tech-list">
      <span className="tech-label">{label}</span>
      <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  )
}
