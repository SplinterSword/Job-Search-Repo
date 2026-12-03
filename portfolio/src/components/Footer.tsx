import { Link } from "react-router-dom";
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <Link to="/" className="flex items-center gap-3">
          <span className="block h-4 w-4 rotate-45 bg-accent" />
          <span className="text-sm font-bold uppercase tracking-[0.2em]">{profile.name}</span>
        </Link>
        <div className="flex flex-wrap gap-5 text-xs font-semibold uppercase tracking-wide">
          {profile.links.map((link) => (
            <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="hover:text-accent">
              {link.label}
            </a>
          ))}
          <a href={`mailto:${profile.email}`} className="hover:text-accent">
            Email
          </a>
        </div>
        <p className="text-xs text-muted">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
