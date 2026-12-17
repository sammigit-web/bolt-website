import { Link } from 'react-router-dom'

export default function Logo({ compact = false }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="DOS Autotransport home">
      <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-brand text-ink-950 shadow-glow transition-transform duration-300 group-hover:scale-105">
        <span className="font-display text-lg font-black leading-none tracking-tighter">DOS</span>
        <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-ink-900 bg-ink-950" />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-base font-extrabold tracking-tight text-white">
            Autotransport
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-brand">
            &amp; Pechhulpservice
          </span>
        </span>
      )}
    </Link>
  )
}
