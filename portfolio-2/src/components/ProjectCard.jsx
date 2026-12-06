import { Link } from "react-router-dom";


export default function ProjectCard({ project }) {
  return (
    <article className="flex flex-col border-2 border-b-8 border-r-8 border-black bg-[#FFF677] p-4">
      <img src={project.image} alt={project.caption} className="h-[180px] w-full border-2 border-black object-cover"/>
      <h3 className="mt-4 text-xl font-bold">{project.title}</h3>
      <p className="my-3">{project.teaser}</p>
      <Link to={`/projects/${project.id}`} className="mt-auto font-bold underline hover:opacity-60">Read more →</Link>
    </article>
  );}