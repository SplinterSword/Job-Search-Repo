import type { Experience } from "../data/portfolio";

type Props = {
  experience: Experience;
  compact?: boolean;
};

export default function ExperienceCard({ experience, compact = false }: Props) {
  const featured = experience.featured && !compact;
  const bullets = compact ? experience.achievements.slice(0, 2) : experience.achievements;

  return (
    <article
      className={`h-full rounded-2xl p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-9 ${
        featured ? "bg-ink text-white" : "border border-black/10 bg-white"
      }`}
    >
      <p
        className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
          featured ? "text-white/50" : "text-muted"
        }`}
      >
        {experience.period} · {experience.location} · {experience.employmentType}
      </p>
      <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{experience.role}</h3>
      <p className="mt-1 text-lg font-semibold text-accent">{experience.company}</p>

      {!compact && (
        <p
          className={`mt-5 max-w-3xl text-sm leading-relaxed ${
            featured ? "text-white/65" : "text-neutral-600"
          }`}
        >
          {experience.description}
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {experience.technologies.slice(0, compact ? 5 : 8).map((tech) => (
          <span
            key={tech}
            className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wide ${
              featured ? "bg-white/10 text-white/80" : "bg-neutral-100 text-neutral-700"
            }`}
          >
            {tech}
          </span>
        ))}
      </div>

      <ul className="mt-6 space-y-3">
        {bullets.map((bullet) => (
          <li
            key={bullet.slice(0, 40)}
            className={`flex gap-3 text-sm leading-relaxed ${
              featured ? "text-white/75" : "text-neutral-700"
            }`}
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
