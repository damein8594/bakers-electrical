import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer>
      <div className="hazard" />
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl font-extrabold uppercase leading-none text-silver">
            Bakers
          </p>
          <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-brand">
            Electrical &amp; Property Maintenance
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-widest">
          <Link to="/" className="hover:text-brand">
            Home
          </Link>
          <Link to="/services" className="hover:text-brand">
            Services
          </Link>
          <Link to="/contact" className="hover:text-brand">
            Contact
          </Link>
        </nav>
      </div>
      <p className="border-t border-line px-5 py-4 text-center font-mono text-[0.65rem] uppercase tracking-widest sm:px-6">
        &copy; {new Date().getFullYear()} Bakers Electrical &amp; Property
        Maintenance
      </p>
    </footer>
  );
}
