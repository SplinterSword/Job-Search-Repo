import { Link, NavLink } from "react-router-dom";

const leftLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
];

const rightLinks = [
  { to: "/work", label: "Works" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
        <div className="flex gap-8">
          {leftLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={({ isActive }) =>
                `nav-link ${isActive ? "nav-link-active" : "text-black"}`}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
        <Link to="/" aria-label="Sparsh Jain home">
          <span className="block h-5 w-5 rotate-45 bg-accent" />
        </Link>
        <div className="flex gap-8">
          {rightLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `nav-link ${isActive ? "nav-link-active" : "text-black"}`}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
