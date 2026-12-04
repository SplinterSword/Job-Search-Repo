import { profile, services, skillGroups, highlights } from "../data/portfolio";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function About() {
  return (
    <div className="mx-auto max-w-7xl space-y-24 px-6 pb-24 sm:px-10">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Reveal entrance>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">About me</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              {profile.headline} with {profile.yearsOfExperience}+ years of experience.
            </h1>
          </Reveal>
        </div>
        <div className="space-y-5 text-base leading-relaxed text-neutral-600">
          {profile.about.map((paragraph, i) => (
            <Reveal key={paragraph.slice(0, 30)} entrance delay={0.1 + i * 0.1}>
              <p>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section>
        <Reveal><SectionHeading label="What I'm doing" /></Reveal>
        <div className="grid gap-px overflow-hidden rounded-2xl bg-black/10 sm:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.07}>
              <div className="h-full bg-white p-8 transition duration-300 hover:bg-neutral-50">
                <h2 className="text-2xl font-bold uppercase tracking-tight sm:text-3xl">{service.title}</h2>
                <p className="mt-3 text-sm text-neutral-600">{service.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section>
        <Reveal><SectionHeading label="Technical skills" /></Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.05}>
              <div className="h-full rounded-xl border border-black/10 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em]">{group.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{group.items.join(" · ")}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section>
        <Reveal><SectionHeading label="Selected highlights" /></Reveal>
        <div className="space-y-5">
          {highlights.slice(0, 4).map((highlight, i) => (
            <Reveal key={highlight.slice(0, 40)} delay={i * 0.07}>
              <p className="border-b border-black/10 pb-5 text-sm leading-relaxed text-neutral-700">
                {highlight}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <section className="rounded-2xl bg-ink p-8 text-white transition duration-500 hover:shadow-2xl sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/50">Education</p>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            {profile.education.degree}, {profile.education.field}
          </h2>
          <p className="mt-3 text-sm text-white/60">
            {profile.education.institution} · {profile.education.year} · CGPA {profile.education.cgpa}
          </p>
        </section>
      </Reveal>
    </div>
  );
}
