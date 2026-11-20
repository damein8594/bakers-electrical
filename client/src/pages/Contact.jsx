import { Mail, Phone, MapPin } from "lucide-react";

const details = [
  { icon: Phone, label: "Phone", value: "Coming soon" },
  { icon: Mail, label: "Email", value: "Coming soon" },
  { icon: MapPin, label: "Areas covered", value: "Coming soon" },
];

export default function Contact() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand">
        Contact
      </p>
      <h1 className="mt-2 font-display text-5xl font-extrabold uppercase text-silver sm:text-6xl">
        Get in touch
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed">
        Tell us what you need and we'll get back to you with clear, practical
        advice.
      </p>

      <div className="mt-12 grid gap-5 sm:grid-cols-3">
        {details.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="rounded-xl border border-line bg-surface p-6"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Icon size={22} />
            </div>
            <p className="text-sm text-muted">{label}</p>
            <p className="mt-1 font-semibold text-silver">{value}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
