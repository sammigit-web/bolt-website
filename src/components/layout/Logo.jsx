export default function Logo({ className = '' }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-ink-950 shadow-glow">
        <span className="font-display text-lg font-black tracking-tight">D</span>
        <span className="absolute -right-1 -top-1 h-3 w-3 rotate-45 rounded-[3px] bg-ink-950 ring-2 ring-brand" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-extrabold tracking-tight text-white">
          DOS<span className="text-brand">.</span>
        </span>
        <span className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-slate-400">
          Autotransport
        </span>
      </span>
    </span>
  )
}
