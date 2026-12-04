import { profile } from "../data/portfolio";
import ArrowIcon from "../components/ArrowIcon";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function Contact() {
  return (
    <div className="mx-auto max-w-7xl space-y-20 px-6 pb-24 sm:px-10">
      <section className="rounded-3xl bg-ink px-6 py-20 text-center text-white sm:px-12">
        <Reveal entrance>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/50">Contact</p>
        </Reveal>
        <Reveal entrance delay={0.08}>
          <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-7xl">Let's collaborate!</h1>
        </Reveal>
        <Reveal entrance delay={0.16}>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-white/60">
            The fastest way to reach me is email. I'll get back to you as soon as I can.
          </p>
        </Reveal>
        <Reveal entrance delay={0.24}>
          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-bold text-white transition duration-300 hover:scale-[1.03] hover:brightness-110 active:scale-[0.98]"
          >
            Say hello
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-accent">
              <ArrowIcon />
            </span>
          </a>
        </Reveal>
      </section>

      <section>
        <Reveal><SectionHeading label="Find me online" /></Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          <Reveal delay={0}>
            <a
              href={`mailto:${profile.email}`}
              className="block h-full rounded-xl border border-black/10 p-6 transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">Email</p>
              <p className="mt-2 text-lg font-semibold">{profile.email}</p>
            </a>
          </Reveal>
          {profile.links.map((link, i) => (
            <Reveal key={link.label} delay={(i + 1) * 0.07}>
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="block h-full rounded-xl border border-black/10 p-6 transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg"
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">{link.label}</p>
                <p className="mt-2 break-all text-lg font-semibold">{link.url}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
