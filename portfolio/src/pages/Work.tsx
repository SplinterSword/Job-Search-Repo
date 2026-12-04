import { projects } from "../data/portfolio";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function Work() {
  return (
    <div className="mx-auto max-w-7xl space-y-20 px-6 pb-24 sm:px-10">
      <section className="rounded-3xl bg-ink px-6 py-16 text-center text-white sm:px-12">
        <Reveal entrance>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/50">Portfolio</p>
        </Reveal>
        <Reveal entrance delay={0.08}>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">Selected Projects</h1>
        </Reveal>
        <Reveal entrance delay={0.16}>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-white/60">
            Full-stack products, AI systems, developer tools and real-time applications built from scratch.
          </p>
        </Reveal>
      </section>

      <section>
        <Reveal><SectionHeading label="All projects" /></Reveal>
        <div className="grid gap-14 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 0.1}>
              <ProjectCard project={project} index={i + 1} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
