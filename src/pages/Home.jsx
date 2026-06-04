import Header from '../components/Header'
import ProjectGrid from '../components/ProjectGrid'
import MinorProjectList from '../components/MinorProjectList'

export default function Home() {
  return (
    <main className="home">
      <Header />
      <ProjectGrid />
      <MinorProjectList />
    </main>
  )
}
