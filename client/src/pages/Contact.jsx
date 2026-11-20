import { Mail, Phone, MapPin } from "lucide-react";

const details = [
  { icon: Phone, label: "Phone", value: "Coming soon" },
  { icon: Mail, label: "Email", value: "Coming soon" },
  { icon: MapPin, label: "Areas covered", value: "Coming soon" },
];

export default function Contact() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-20">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand sm:text-sm">
        Contact
      </p>
      <h1 className="mt-2 font-display text-4xl font-extrabold uppercase text-silver sm:text-6xl">
        Get in touch
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed sm:text-base">
        Tell us what you need and we'll get back to you with clear, practical
        advice.
      </p>

      <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5">
        {details.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="flex items-center gap-4 rounded-xl border border-line bg-surface p-5 sm:block sm:p-6"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand sm:mb-4">
              <Icon size={22} />
            </div>
            <div>
              <p className="text-sm text-muted">{label}</p>
              <p className="mt-0.5 font-semibold text-silver sm:mt-1">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
