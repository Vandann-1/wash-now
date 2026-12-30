export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-2xl font-extrabold ${light ? "text-white" : "text-forest"}`}>
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <rect width="34" height="34" rx="10" fill="#b6e66c" />
        <path d="M17 6c4.5 6 7.5 9.8 7.5 13.6a7.5 7.5 0 0 1-15 0C9.500 15.800 12.500 12 17 6Z" fill="#17251e" />
        <path d="M13.5 20.5a4 4 0 0 0 3.5 3.500" stroke="#b6e66c" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
      Wash Now
    </span>
  );
}
