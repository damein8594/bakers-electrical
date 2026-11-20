import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import CTA from "../components/CTA";
import { services, reasons } from "../data/services";
import logo from "../assets/baker-logo.jpeg";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-grid absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,193,7,0.12),transparent_55%)]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-6 sm:py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="inline-block rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-widest text-brand sm:text-xs">
              Homeowners &amp; Landlords
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[0.95] text-silver sm:text-6xl lg:text-7xl">
              A reliable service{" "}
              <span className="text-brand">you can trust</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg">
              At Bakers Electrical &amp; Property Maintenance, we understand the
              importance of keeping your home or property safe, functional and
              well maintained.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed sm:text-base">
              A dependable, professional service built on quality workmanship,
              attention to detail and a straightforward approach to every job.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-6 py-3 font-semibold text-black transition-colors hover:bg-brand-dark"
              >
                Get in touch <ArrowRight size={18} />
              </Link>
              <Link
                to="/services"
                className="rounded-md border border-line px-6 py-3 text-center font-semibold text-silver transition-colors hover:border-brand hover:text-brand"
              >
                Our services
              </Link>
            </div>
          </div>

          <div className="relative mx-auto hidden w-full max-w-md sm:block">
            <div className="absolute -inset-4 rounded-3xl bg-brand/10 blur-2xl" />
            <img
              src={logo}
              alt="Bakers Electrical & Property Maintenance"
              className="relative w-full rounded-3xl border border-line"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-20">
        <div className="mb-8 max-w-2xl sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand sm:text-sm">
            What we do
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-silver sm:text-5xl">
            Our services
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="border-y border-line bg-surface/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-6 sm:py-20 lg:grid-cols-3 lg:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand sm:text-sm">
              Why Bakers
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-silver sm:text-5xl">
              Why choose us?
            </h2>
            <p className="mt-4 text-sm leading-relaxed sm:text-base">
              We treat every property with respect and deliver a service you can
              feel confident in.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 sm:gap-8 lg:col-span-2">
            {reasons.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-silver">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-12 sm:pt-20">
        <CTA />
      </div>
    </main>
  );
}
