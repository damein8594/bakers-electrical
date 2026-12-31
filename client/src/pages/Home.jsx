import { Link } from "react-router-dom";
import ServiceList from "../components/ServiceList";
import CTA from "../components/CTA";
import { reasons } from "../data/services";
import logo from "../assets/baker-logo.jpeg";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-brand">
              Homeowners and landlords
            </p>
            <h1 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.92] text-silver sm:text-7xl">
              A reliable service you can trust
            </h1>
            <div className="mt-6 max-w-xl space-y-4">
              <p className="text-lg text-silver">
                At Bakers Electrical &amp; Property Maintenance, we understand
                the importance of keeping your home or property safe, functional
                and well maintained.
              </p>
              <p>
                We provide a dependable, professional service for homeowners and
                landlords, taking pride in quality workmanship, attention to
                detail and a straightforward approach to every job.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="bg-brand px-5 py-3 text-center font-mono text-xs font-medium uppercase tracking-widest text-black hover:bg-white"
              >
                Contact us
              </Link>
              <Link
                to="/services"
                className="border border-line px-5 py-3 text-center font-mono text-xs font-medium uppercase tracking-widest text-silver hover:border-brand hover:text-brand"
              >
                What we do
              </Link>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <img
              src={logo}
              alt="Bakers Electrical & Property Maintenance"
              className="w-full mix-blend-lighten"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-brand">
              Services
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase text-silver sm:text-5xl">
              What we do
            </h2>
          </div>
          <Link
            to="/services"
            className="hidden font-mono text-xs uppercase tracking-widest text-silver hover:text-brand sm:block"
          >
            All services &rarr;
          </Link>
        </div>
        <ServiceList />
      </section>

      {/* Why choose us */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16 lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-brand">
              Why Bakers
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase leading-none text-silver sm:text-5xl">
              Why choose us?
            </h2>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8 lg:mt-0">
            {reasons.map((r) => (
              <div key={r.title}>
                <div className="mb-4 h-0.5 w-8 bg-brand" />
                <h3 className="font-display text-2xl font-bold uppercase leading-none text-silver">
                  {r.title}
                </h3>
                <p className="mt-2">{r.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
