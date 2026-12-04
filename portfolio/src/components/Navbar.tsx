import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const allLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/work", label: "Works" },
  { to: "/contact", label: "Contact" },
];

const leftLinks = allLinks.slice(0, 3);
const rightLinks = allLinks.slice(3);

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {open ? (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6 6 18" />
        </>
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const reduced = useReducedMotion();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
        <div className="hidden w-full items-center justify-between md:flex">
          <div className="flex gap-8">
            {leftLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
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
        </div>

        <div className="flex w-full items-center justify-between md:hidden">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3"
            aria-label="Sparsh Jain home"
          >
            <span className="block h-5 w-5 rotate-45 bg-accent" />
            <span className="text-sm font-bold uppercase tracking-[0.18em]">Sparsh Jain</span>
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-black transition hover:border-accent hover:text-accent"
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="border-t border-black/5 bg-white px-6 pb-6 pt-2 shadow-lg md:hidden"
            initial={reduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col gap-1">
              {allLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-3 text-sm font-bold uppercase tracking-[0.12em] transition ${
                      isActive ? "bg-neutral-100 text-accent" : "text-black hover:bg-neutral-50"
                    }`}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
