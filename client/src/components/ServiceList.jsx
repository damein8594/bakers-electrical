import { services } from "../data/services";

export default function ServiceList() {
  return (
    <ul className="border-t border-line">
      {services.map((s) => (
        <li
          key={s.title}
          className="grid gap-2 border-b border-line py-6 sm:grid-cols-12 sm:gap-6 sm:py-8"
        >
          <h3 className="font-display text-3xl font-bold uppercase leading-none text-silver sm:col-span-5 sm:text-4xl">
            {s.title}
          </h3>
          <p className="sm:col-span-7">{s.description}</p>
        </li>
      ))}
    </ul>
  );
}
