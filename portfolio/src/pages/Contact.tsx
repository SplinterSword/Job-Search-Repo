import { profile } from "../data/portfolio";
import SectionHeading from "../components/SectionHeading";

export default function Contact() {
  return (
    <div className="mx-auto max-w-7xl space-y-20 px-6 pb-24 sm:px-10">
      <section className="rounded-3xl bg-ink px-6 py-20 text-center text-white sm:px-12">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/50">Contact</p>
        <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-7xl">Let's collaborate!</h1>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-white/60">
          The fastest way to reach me is email. I'll get back to you as soon as I can.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-flex items-center gap-4 rounded-full bg-accent px-8 py-4 text-sm font-bold text-white transition hover:brightness-110"
        >
          Say hello
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-accent">→</span>
        </a>
      </section>

      <section>
        <SectionHeading label="Find me online" />
        <div className="grid gap-4 sm:grid-cols-2">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-xl border border-black/10 p-6 transition hover:border-accent"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">Email</p>
            <p className="mt-2 text-lg font-semibold">{profile.email}</p>
          </a>
          {profile.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-black/10 p-6 transition hover:border-accent"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">{link.label}</p>
              <p className="mt-2 break-all text-lg font-semibold">{link.url}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
