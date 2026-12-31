import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
];

const button =
  "bg-brand px-5 py-3 text-center font-mono text-xs font-medium uppercase tracking-widest text-black hover:bg-white";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `font-mono text-xs uppercase tracking-widest ${
      isActive ? "text-brand" : "text-silver hover:text-brand"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-6">
        <Link to="/" onClick={() => setOpen(false)}>
          <span className="block font-display text-2xl font-extrabold uppercase leading-none tracking-wide text-silver">
            Bakers
          </span>
          <span className="block font-mono text-[0.6rem] uppercase tracking-[0.18em] text-brand">
            Electrical &amp; Property Maintenance
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/contact" className={button}>
            Contact us
          </Link>
        </nav>

        <button
          className="font-mono text-xs uppercase tracking-widest text-silver md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-ink px-5 pb-5 md:hidden">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block border-b border-line py-4 font-display text-2xl font-bold uppercase ${
                  isActive ? "text-brand" : "text-silver"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className={`${button} mt-5 block`}
          >
            Contact us
          </Link>
        </nav>
      )}
    </header>
  );
}
