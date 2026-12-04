import type { Project } from "../data/portfolio";

type Props = {
  project: Project;
  index?: number;
};

export default function ProjectCard({ project, index }: Props) {
  return (
    <article className="group h-full transition duration-300 hover:-translate-y-1">
      <div className="overflow-hidden rounded-2xl bg-neutral-100 transition-shadow duration-300 group-hover:shadow-xl">
        {project.image ? (
          <img
            src={project.image}
            alt={project.name}
            loading="lazy"
            className="project-image transition duration-500 group-hover:brightness-95"
          />
        ) : (
          <div className="project-image flex items-center justify-center bg-ink px-6 text-center">
            <span className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {project.name}
            </span>
          </div>
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
            {index !== undefined ? `${String(index).padStart(2, "0")} / PROJECT` : "PROJECT"}
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{project.name}</h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-600">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-black/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-2 text-right text-xs font-semibold uppercase tracking-wide">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:underline"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
