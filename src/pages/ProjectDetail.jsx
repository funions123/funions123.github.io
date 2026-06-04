import { useParams, useNavigate } from 'react-router-dom'
import { majorProjects } from '../data/projects'
import ImageSlideshow from '../components/ImageSlideshow'

export default function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = majorProjects.find((p) => p.id === id)

  if (!project) {
    return (
      <main className="detail">
        <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
        <p>Project not found.</p>
      </main>
    )
  }

  return (
    <main className="detail">
      <button className="back-btn" onClick={() => navigate('/')}>← Back</button>

      <div className="detail-card">
        <h1 className="detail-title">{project.title}</h1>
        <p className="detail-short">{project.shortDescription}</p>
        <ImageSlideshow screenshots={project.screenshots} title={project.title} />
      </div>

      <div className="detail-body">
        <p className="detail-desc">{project.longDescription}</p>
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer" className="detail-link">
            View Source Code
          </a>
        )}
      </div>
    </main>
  )
}
