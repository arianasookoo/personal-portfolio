import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

// Some projects appear under more than one category; show each once.
const uniqueProjects = projects.filter(
  (project, i) => projects.findIndex((p) => p.title === project.title) === i,
)

export default function Projects({ title = '/ projects', items = uniqueProjects }) {
  return (
    <>
      <h2 className="font-display font-normal text-5xl mb-12 ml-[8%]">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 px-2">
        {items.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </>
  )
}
