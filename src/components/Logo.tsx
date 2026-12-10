export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id="dg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7ff0c4" />
          <stop offset="1" stopColor="#0e9f6e" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#dg)" />
      <path d="M9.5 23.5 24 10.5l14.5 13" fill="none" stroke="#04150d" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 21.5V37h20V21.5" fill="none" stroke="#04150d" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m19.5 29 3.6 3.6 6.4-7.4" fill="none" stroke="#f5a524" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="font-display text-[1.35rem] font-extrabold tracking-tight">FixNest</span>
    </span>
  );
}
