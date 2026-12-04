import { Link } from "react-router-dom";
import { experiences, profile, projects, services, skillGroups } from "../data/portfolio";
import ArrowIcon from "../components/ArrowIcon";
import ExperienceCard from "../components/ExperienceCard";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function Home() {
  const featured = experiences.filter((experience) => experience.featured);

  return (
    <div className="mx-auto max-w-7xl space-y-24 px-6 pb-24 sm:px-10">
      <section className="hero-card px-6 pb-28 pt-16 text-center text-white sm:px-12 sm:pb-32 sm:pt-24">
        <Reveal entrance delay={0}>
          <p className="mb-8 text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">
            {profile.headline} · {profile.yearsOfExperience}+ years
          </p>
        </Reveal>
        <Reveal entrance delay={0.08}>
          <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {profile.heroTitle}
          </h1>
        </Reveal>
        <Reveal entrance delay={0.16}>
          <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
            {profile.heroSubtitle}
          </p>
        </Reveal>
        <Reveal entrance delay={0.24}>
          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-bold text-white transition duration-300 hover:scale-[1.03] hover:brightness-110 active:scale-[0.98]"
          >
            Contact Me
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-accent">
              <ArrowIcon />
            </span>
          </a>
        </Reveal>

        <Reveal entrance delay={0.32}>
          <div className="mt-16 grid gap-5 pb-6 sm:grid-cols-2">
            {projects.slice(0, 2).map((project) => (
              <Link key={project.id} to="/work" className="group min-w-0 overflow-hidden rounded-2xl text-left">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.name}
                    className="project-image rounded-2xl transition duration-500 group-hover:brightness-95"
                  />
                ) : (
                  <div className="project-image flex items-center justify-center rounded-2xl bg-neutral-900 text-2xl font-bold text-white">
                    {project.name}
                  </div>
                )}
                <p className="mt-4 inline-block shrink-0 whitespace-nowrap rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white/90">
                  {project.name}
                </p>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <section>
        <Reveal><SectionHeading label="About me" /></Reveal>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal delay={0.06}>
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Full-stack engineer who likes hard problems and useful software.
            </h2>
            <Link to="/about" className="mt-6 inline-block text-sm font-bold uppercase tracking-wide text-accent transition hover:translate-x-1 hover:underline">
              More about me →
            </Link>
          </Reveal>
          <div className="space-y-5 text-base leading-relaxed text-neutral-600">
            {profile.about.map((paragraph, i) => (
              <Reveal key={paragraph.slice(0, 30)} delay={0.1 + i * 0.08}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <Reveal><SectionHeading label="Experience" /></Reveal>
        <div className="grid gap-6 lg:grid-cols-2">
          {featured.map((experience, i) => (
            <Reveal key={experience.id} delay={i * 0.1}>
              <ExperienceCard experience={experience} compact />
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <Link
            to="/experience"
            className="mt-8 inline-block text-sm font-bold uppercase tracking-wide text-accent transition hover:translate-x-1 hover:underline"
          >
            Full experience →
          </Link>
        </Reveal>
      </section>

      <section>
        <Reveal><SectionHeading label="What I'm doing" /></Reveal>
        <div className="grid gap-px overflow-hidden rounded-2xl bg-black/10 sm:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.07}>
              <div className="h-full bg-white p-8 transition duration-300 hover:bg-neutral-50">
                <h3 className="text-2xl font-bold uppercase tracking-tight sm:text-3xl">{service.title}</h3>
                <p className="mt-3 text-sm text-neutral-600">{service.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section>
        <Reveal><SectionHeading label="Core skills" /></Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.slice(0, 6).map((group, i) => (
            <Reveal key={group.title} delay={i * 0.06}>
              <div className="h-full rounded-xl border border-black/10 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em]">{group.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{group.items.join(" · ")}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section>
        <Reveal><SectionHeading label="Selected projects" /></Reveal>
        <div className="grid gap-12 md:grid-cols-2">
          {projects.slice(0, 4).map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 0.1}>
              <ProjectCard project={project} index={i + 1} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <Link to="/work" className="mt-12 inline-block text-sm font-bold uppercase tracking-wide text-accent transition hover:translate-x-1 hover:underline">
            View all work →
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
