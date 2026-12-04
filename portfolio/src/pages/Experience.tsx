import { experiences } from "../data/portfolio";
import ExperienceCard from "../components/ExperienceCard";
import Reveal from "../components/Reveal";

export default function Experience() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-6 pb-24 sm:px-10">
      <section className="rounded-3xl bg-ink px-6 py-16 text-center text-white sm:px-12">
        <Reveal entrance>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/50">Career</p>
        </Reveal>
        <Reveal entrance delay={0.08}>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">Experience</h1>
        </Reveal>
        <Reveal entrance delay={0.16}>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-white/60">
            Full-stack and AI engineering roles across startups — from zero-to-one products to
            production AI systems, real-time collaboration and data pipelines.
          </p>
        </Reveal>
      </section>

      <section className="space-y-8">
        {experiences.map((experience, i) => (
          <Reveal key={experience.id} delay={i * 0.08}>
            <ExperienceCard experience={experience} />
          </Reveal>
        ))}
      </section>
    </div>
  );
}
