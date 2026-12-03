import { profile, services, skillGroups, highlights } from "../data/portfolio";
import SectionHeading from "../components/SectionHeading";

export default function About() {
  return (
    <div className="mx-auto max-w-7xl space-y-24 px-6 pb-24 sm:px-10">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">About me</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {profile.headline} with {profile.yearsOfExperience}+ years of experience.
          </h1>
        </div>
        <div className="space-y-5 text-base leading-relaxed text-neutral-600">
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 30)}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading label="What I'm doing" />
        <div className="grid gap-px overflow-hidden rounded-2xl bg-black/10 sm:grid-cols-2">
          {services.map((service) => (
            <div key={service.title} className="bg-white p-8">
              <h2 className="text-2xl font-bold uppercase tracking-tight sm:text-3xl">{service.title}</h2>
              <p className="mt-3 text-sm text-neutral-600">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading label="Technical skills" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="rounded-xl border border-black/10 p-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em]">{group.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading label="Selected highlights" />
        <div className="space-y-5">
          {highlights.slice(0, 4).map((highlight) => (
            <p key={highlight.slice(0, 40)} className="border-b border-black/10 pb-5 text-sm leading-relaxed text-neutral-700">
              {highlight}
            </p>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-ink p-8 text-white sm:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/50">Education</p>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
          {profile.education.degree}, {profile.education.field}
        </h2>
        <p className="mt-3 text-sm text-white/60">
          {profile.education.institution} · {profile.education.year} · CGPA {profile.education.cgpa}
        </p>
      </section>
    </div>
  );
}
