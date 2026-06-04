import { useNavigate } from 'react-router-dom'

export default function ProjectCard({ project }) {
  const navigate = useNavigate()

  return (
    <div
      className="project-card"
      onClick={() => navigate(`/project/${project.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/project/${project.id}`)}
    >
      <h2 className="card-title">{project.title}</h2>
      <p className="card-desc">{project.shortDescription}</p>
    </div>
  )
}
