import { useParams, Link } from "react-router-dom";
import projects from "../data/projects";

export default function ProjectArticle() {
  const { id } = useParams();
  const project = projects.find((project) => project.id === id);

  if (!project) {
    return <p className="p-10">Project not found.</p>;
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert("Link copied!");
    } catch {
      alert("Could not copy link.");
    }}

  return (
    <section className="min-h-[450px] border-y-2 border-black bg-[#A7D6FF] px-5 py-12">
      <article className="mx-auto max-w-[850px] border-2 border-b-8 border-r-8 border-black bg-[#FFF677] p-6 md:p-10">
        <Link to="/projects" className="underline hover:opacity-60">← Back to projects</Link>
        <h2 className="mt-6 text-3xl font-bold">{project.title}</h2>
        <p className="my-4">{project.teaser}</p>
        <button onClick={copyLink} className="mb-6 cursor-pointer border-2 border-black px-4 py-2 hover:bg-black hover:text-white">Copy link</button>
        <figure>
          <img src={project.image} alt={project.caption} className="w-full border-2 border-black" />
          <figcaption className="mt-2 text-sm italic">{project.caption}</figcaption>
        </figure>
        <div className="my-6 flex flex-wrap gap-6 font-bold">
          {project.liveUrl && (<a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="underline hover:opacity-60">Live website</a>)}
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="underline hover:opacity-60">GitHub repository</a>
          <a href={project.readmeUrl} target="_blank" rel="noopener noreferrer" className="underline hover:opacity-60">README</a>
        </div>
        <h3 className="mb-3 text-2xl font-bold">About the project</h3>
        <p className="whitespace-pre-line">{project.description}</p>
      </article>
    </section>
  );}