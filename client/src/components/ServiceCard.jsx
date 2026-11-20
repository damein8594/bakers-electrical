export default function ServiceCard({ icon: Icon, title, description }) {
  return (
    <div className="group rounded-xl border border-line bg-surface p-6 transition duration-200 hover:-translate-y-1 hover:border-brand/60">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-black">
        <Icon size={22} />
      </div>
      <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-silver">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
