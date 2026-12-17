export default function ServiceCard({ icon: Icon, title, text, index = 0 }) {
  return (
    <article
      className="group card animate-fade-up transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/40"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-brand-400/10 text-brand-400 transition-colors group-hover:bg-brand-400 group-hover:text-ink-950">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
    </article>
  )
}
