// Alternating tilts, matching the hand-placed look of the mockup.
const tilts = ['rotate-[4deg]', '-rotate-[2deg]', 'rotate-[3.5deg]', '-rotate-[2.5deg]']

export default function ProjectCard({ project, index = 0 }) {
  const tilt = tilts[index % tilts.length]

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      title={project.title}
      className={`group block aspect-[16/10] w-full overflow-hidden border-2 border-[#9a9a9a] bg-[#e3e0d6] ${tilt} transition-transform duration-300 hover:rotate-0 hover:scale-105 hover:border-green`}
    >
      {project.image ? (
        <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
      ) : (
        // Empty placeholder until a thumbnail is added.
        <span className="sr-only">{project.title}</span>
      )}
    </a>
  )
}
