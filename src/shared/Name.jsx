// The site's headings: a small line above a large one. With `hindi`, the large
// line is shown in Hindi, holds still, and `big` is what screen readers say.
export default function Name({ small, big, hindi, as: Tag = 'h2', className = '' }) {
  return (
    <Tag className={`name ${className}`}>
      {small && <><span className="name-small" data-lines>{small}</span>{' '}</>}
      {hindi ? (
        <>
          <span className="name-hindi" lang="hi" aria-hidden="true">{hindi}</span>
          <span className="sr-only">{big}</span>
        </>
      ) : <span className="name-big" data-lines>{big}</span>}
    </Tag>
  )
}
