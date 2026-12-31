import ServiceList from "../components/ServiceList";
import CTA from "../components/CTA";

export default function Services() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-5 pt-12 sm:px-6 sm:pt-16">
        <p className="font-mono text-xs uppercase tracking-widest text-brand">
          Services
        </p>
        <h1 className="mt-2 font-display text-5xl font-extrabold uppercase leading-none text-silver sm:text-7xl">
          What we do
        </h1>
        <p className="mt-5 max-w-xl">
          From electrical work to everyday repairs, we provide support for
          homeowners and landlords with a range of maintenance needs.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14">
        <ServiceList />
      </section>

      <CTA />
    </main>
  );
}
