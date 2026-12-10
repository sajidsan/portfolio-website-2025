/* ── Mellow, the cat ────────────────────────────────────────────
   Drawn from the old favicon: flat-topped head with corner ears,
   happy-squint eyes, whiskers past the cheeks, a big toothy grin.
   Winks (right eye closes flat) when its parent .cat-wink is hovered. */

const OUTLINE = "#2b2b2b"

export function CatFace({
  size = 120,
  fill = "var(--orange)",
  className,
}: { size?: number | string; fill?: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={`cat-face ${className ?? ""}`} aria-hidden="true">
      <defs>
        <clipPath id="mellow-grin">
          <path d="M25 73 Q60 83 95 73 Q92 103 60 103 Q28 103 25 73 Z" />
        </clipPath>
      </defs>
      <g className="cat-head" stroke={OUTLINE} strokeLinecap="round" strokeLinejoin="round">
        {/* whiskers (behind the head) */}
        <g strokeWidth="3">
          <path d="M1 57 L28 61" />
          <path d="M1 70 L28 66" />
          <path d="M119 57 L92 61" />
          <path d="M119 70 L92 66" />
        </g>

        {/* head: corner ears, slight dip between them, chubby cheeks */}
        <path
          d="M14 12 L37 27 Q60 22 83 27 L106 12 L107 64 Q106 110 60 110 Q14 110 13 64 Z"
          fill={fill}
          strokeWidth="3.5"
        />

        {/* happy-squint eyes */}
        <g fill="none" strokeWidth="3.5">
          <path d="M33 52 Q41 41 49 52" />
          <path className="cat-eye-r" d="M71 52 Q79 41 87 52" />
        </g>

        {/* little "w" mouth */}
        <path d="M52 63 Q56 68 60 63 Q64 68 68 63" fill="none" strokeWidth="3" />

        {/* grin: filled edge to edge with teeth, clipped to the mouth */}
        <g clipPath="url(#mellow-grin)">
          <rect x="22" y="70" width="76" height="36" fill="#fff" stroke="none" />
          <path d="M42 70 V106 M60 70 V106 M78 70 V106" strokeWidth="2.5" />
        </g>
        <path d="M25 73 Q60 83 95 73 Q92 103 60 103 Q28 103 25 73 Z" fill="none" strokeWidth="3.5" />
      </g>
    </svg>
  )
}
