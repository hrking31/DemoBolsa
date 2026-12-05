// El mismo dibujo del icono y del README; la línea se vuelve a trazar cada 4 s.
export default function Logo({ className = "" }) {
  return (
    <svg viewBox="17 77 406 406" aria-hidden="true" className={className}>
      <rect x="20" y="80" width="400" height="400" rx="88" fill="#111a2c" stroke="#2c3d5c" strokeWidth="6" />
      <path d="M20 180H420M20 280H420M20 380H420M120 80V480M220 80V480M320 80V480" stroke="#1f2b40" strokeWidth="4" />
      <path
        className="logo-line"
        pathLength="1"
        d="M78 384L134 318L178 350L238 244L282 282L362 168"
        fill="none"
        stroke="#16c784"
        strokeWidth="32"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="logo-dot" cx="362" cy="168" r="31" fill="#16c784" />
    </svg>
  );
}
