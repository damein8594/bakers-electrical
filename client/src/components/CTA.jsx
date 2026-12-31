import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16 lg:grid lg:grid-cols-12 lg:gap-8">
        <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] text-silver sm:text-6xl lg:col-span-7">
          Your property matters.{" "}
          <span className="text-brand">We make it our priority.</span>
        </h2>
        <div className="mt-6 lg:col-span-5 lg:mt-2">
          <p>
            Whether you need electrical work, a repair or general property
            maintenance, our aim is to make the process simple and stress-free,
            with clear communication from start to finish.
          </p>
          <Link
            to="/contact"
            className="mt-6 block bg-brand px-5 py-3 text-center font-mono text-xs font-medium uppercase tracking-widest text-black hover:bg-white sm:inline-block"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
