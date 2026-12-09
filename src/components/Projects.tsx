import SectionTitle from "./SectionTitle";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/content";

export default function Projects() {
  return (
    <section id="projects" className="section-wrap">
      <SectionTitle
        eyebrow="03 / Featured Projects"
        title="Proof through practical builds."
        text="These case studies reflect my work across computer vision, NLP, and predictive analytics—each focused on solving a real data problem."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
    </section>
  );
}
