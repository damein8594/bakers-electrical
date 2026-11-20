import ServiceCard from "../components/ServiceCard";
import CTA from "../components/CTA";
import { services } from "../data/services";

export default function Services() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-line">
        <div className="bg-grid absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">
            What we do
          </p>
          <h1 className="mt-2 font-display text-5xl font-extrabold uppercase text-silver sm:text-6xl">
            Our services
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed">
            From electrical work to everyday repairs, we provide support for
            homeowners and landlords with a range of maintenance needs.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </section>

      <CTA />
    </main>
  );
}
