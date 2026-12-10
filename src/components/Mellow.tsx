/* ── Mellow, the cat ────────────────────────────────────────────
   Geometric descendant of the old favicon: big grin, happy squint.
   Winks (right eye closes flat) when its parent is hovered.       */

export function CatFace({
  size = 120,
  fill = "var(--orange)",
  className,
}: { size?: number | string; fill?: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={`cat-face ${className ?? ""}`} aria-hidden="true">
      <g className="cat-head">
        {/* ears */}
        <polygon points="14,52 22,6 52,30" fill={fill} stroke="var(--ink)" strokeWidth="5" strokeLinejoin="round" />
        <polygon points="106,52 98,6 68,30" fill={fill} stroke="var(--ink)" strokeWidth="5" strokeLinejoin="round" />
        {/* head */}
        <rect x="10" y="26" width="100" height="84" rx="34" fill={fill} stroke="var(--ink)" strokeWidth="5" />
        {/* happy-squint eyes */}
        <path d="M30 56 q10 -12 20 0" fill="none" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
        <path className="cat-eye-r" d="M70 56 q10 -12 20 0" fill="none" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
        {/* grin */}
        <path d="M26 70 H94 Q92 98 60 98 Q28 98 26 70 Z" fill="#fff" stroke="var(--ink)" strokeWidth="5" strokeLinejoin="round" />
        <path d="M26 80 H94 M43 70 V96 M60 70 V98 M77 70 V96" stroke="var(--ink)" strokeWidth="3.5" />
      </g>
    </svg>
  )
}
