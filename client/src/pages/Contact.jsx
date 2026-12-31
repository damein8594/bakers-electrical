const details = [
  { label: "Phone", value: "Coming soon" },
  { label: "Email", value: "Bakers.electrical.property@outlook.com" },
  { label: "Areas covered", value: "Coming soon" },
];

export default function Contact() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-brand">
        Contact
      </p>
      <h1 className="mt-2 font-display text-5xl font-extrabold uppercase leading-none text-silver sm:text-7xl">
        Get in touch
      </h1>
      <p className="mt-5 max-w-xl">
        Tell us what you need and we'll get back to you with clear, practical
        advice.
      </p>

      <dl className="mt-10 border-t border-line">
        {details.map((d) => (
          <div
            key={d.label}
            className="border-b border-line py-5 sm:grid sm:grid-cols-12 sm:gap-6"
          >
            <dt className="font-mono text-xs uppercase tracking-widest text-brand sm:col-span-4">
              {d.label}
            </dt>
            <dd className="mt-1 text-lg text-silver sm:col-span-8 sm:mt-0">
              {d.value}
            </dd>
          </div>
        ))}
      </dl>
    </main>
  );
}
