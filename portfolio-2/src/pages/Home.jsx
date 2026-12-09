import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function Home() {
  return (
    <section className="px-6 pt-20 pb-10">
      <div className="mx-auto max-w-[1000px]">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.filter((project) => project.featured).map((project) => (
            <ProjectCard key={project.id} project={project} />
       ))}
        </div>
      </div>
    </section>
  );}