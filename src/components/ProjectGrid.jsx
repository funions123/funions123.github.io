import ProjectCard from './ProjectCard'
import { majorProjects } from '../data/projects'

export default function ProjectGrid() {
  return (
    <section className="project-grid-section">
      <h2 className="section-heading">Projects</h2>
      <div className="project-grid">
        {majorProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
