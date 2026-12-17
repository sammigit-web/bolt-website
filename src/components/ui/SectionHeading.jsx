export default function SectionHeading({ eyebrow, title, lead, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'items-start'
  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignment}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-[2.65rem]">
        {title}
      </h2>
      {lead ? <p className="text-base leading-relaxed text-slate-400 sm:text-lg">{lead}</p> : null}
    </div>
  )
}
