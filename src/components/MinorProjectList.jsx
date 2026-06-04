import MinorProjectItem from './MinorProjectItem'
import { minorProjects } from '../data/projects'

export default function MinorProjectList() {
  return (
    <section className="minor-projects-section">
      <h2 className="section-heading">Other Work</h2>
      <ul className="minor-list">
        {minorProjects.map((project) => (
          <MinorProjectItem key={project.id} project={project} />
        ))}
      </ul>
    </section>
  )
}
