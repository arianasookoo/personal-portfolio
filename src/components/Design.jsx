import { projects } from '../data/projects'
import Projects from './Projects'

const designs = projects.filter((project) => project.category === 'design')

export default function Design() {
  return <Projects title="/ design" items={designs} />
}
