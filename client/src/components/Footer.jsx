import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-xl font-bold uppercase tracking-wide text-silver">
            Bakers Electrical &amp; Property Maintenance
          </p>
          <p className="mt-1 text-sm">
            Your property matters. We make it our priority.
          </p>
        </div>
        <nav className="flex gap-6 text-sm">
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
      <div className="border-t border-line py-4 text-center text-xs">
        &copy; {new Date().getFullYear()} Bakers Electrical &amp; Property
        Maintenance. All rights reserved.
      </div>
    </footer>
  );
}
