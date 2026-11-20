import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-surface px-8 py-14 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,193,7,0.14),transparent_65%)]" />
        <p className="relative mx-auto max-w-2xl text-sm leading-relaxed sm:text-base">
          Whether you need electrical work, a repair or general property
          maintenance, our aim is to make the process simple and stress-free,
          with clear communication from start to finish.
        </p>
        <h2 className="relative mt-6 font-display text-4xl font-extrabold uppercase text-silver sm:text-5xl">
          Your property matters.
          <span className="block text-brand">We make it our priority.</span>
        </h2>
        <Link
          to="/contact"
          className="relative mt-8 inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 font-semibold text-black transition-colors hover:bg-brand-dark"
        >
          Get in touch <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
