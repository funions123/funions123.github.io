import { useState } from 'react'

export default function MinorProjectItem({ project }) {
  const [open, setOpen] = useState(false)

  return (
    <li className={`minor-item ${open ? 'open' : ''}`}>
      <button className="minor-item-header" onClick={() => setOpen(!open)}>
        <span>{project.title}</span>
        <span className="minor-item-arrow">{open ? '▲' : '▼'}</span>
      </button>
      <div className="minor-item-body">
        <p>{project.description}</p>
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer" className="minor-item-link">
            View Source Code
          </a>
        )}
        {project.modLink && (
          <a href={project.modLink} target="_blank" rel="noreferrer" className="minor-item-link">
            View Mod Page
          </a>
        )}
      </div>
    </li>
  )
}
