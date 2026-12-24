import ZoomImage from './ZoomImage'

/** A photo-booth strip: several shots on one continuous white print. Each one enlarges. */
export default function PhotoStrip({ shots, className = '' }) {
  return (
    <div className={`strip ${className}`}>
      {shots.map((s) => <ZoomImage key={s.alt} {...s} />)}
    </div>
  )
}
