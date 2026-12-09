import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  const buttonStyle = "block w-full border border-black bg-[#FFF677] py-1 text-center font-bold shadow-[3px_3px_0px_#000] transition-all duration-150 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none focus-visible:translate-x-[3px] focus-visible:translate-y-[3px] focus-visible:shadow-none active:bg-[#E9DF65]";

  return (
    <article className="flex flex-col">
      <h3 className="mb-1 text-xl font-bold">
        {project.title}
      </h3>
      <div className="flex flex-1 flex-col border-2 border-b-8 border-r-8 border-black bg-[#FFF677]">
            <div className="flex-1 p-4">
            <img
                src={project.image}
                alt={project.caption}
            className="h-[180px] w-full border-2 border-black object-cover shadow-[4px_4px_0px_#000]"/>
          <p className="mt-6 mb-3">
            {project.teaser}
          </p>
        </div>
        <div className="flex flex-col gap-2 p-3">
          <Link
                to={`/projects/${project.id}`} className={buttonStyle}>
                Read more →
            </Link>
            {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={buttonStyle}>Visit website</a>
            )}
            {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={buttonStyle}>GitHub repository</a>
            )}
            {project.readmeUrl && (
            <a href={project.readmeUrl} target="_blank" rel="noopener noreferrer" className={buttonStyle}>README.md</a>
            )}
        </div>
      </div>
    </article>
  );}