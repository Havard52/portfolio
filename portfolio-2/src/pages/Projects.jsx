import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";



export default function Projects() {
  return (
    <section className="border-y-2 border-black bg-[#A7D6FF] px-6 py-12">
      <div className="mx-auto max-w-[1100px]">
        <h2 className="mb-6 text-3xl">Projects</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );}