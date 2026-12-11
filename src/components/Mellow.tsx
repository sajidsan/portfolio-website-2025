/* ── Mellow, the cat ────────────────────────────────────────────
   Drawn from the old favicon: flat-topped head with corner ears,
   happy-squint eyes, a small upturned nose, whiskers over the cheeks,
   and a grin that is all teeth.
   Closes both eyes in a contented smile when its parent .cat-wink is hovered. */

import { useId } from "react"

const OUTLINE = "#2b2b2b"
const GRIN = "M27 71 Q60 79 93 71 Q91 98 60 98 Q29 98 27 71 Z"

export function CatFace({
  size = 120,
  fill = "var(--orange)",
  className,
  weight = 1,
  whiskers = true,
}: { size?: number | string; fill?: string; className?: string; weight?: number; whiskers?: boolean }) {
  const clipId = `mellow-grin-${useId().replace(/:/g, "")}`
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={`cat-face ${className ?? ""}`} aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <path d={GRIN} />
        </clipPath>
      </defs>
      <g className="cat-head" stroke={OUTLINE} strokeLinecap="round" strokeLinejoin="round">
        {/* head: wide flat crown, corner ears, full cheeks tapering to a round chin */}
        <path
          d="M12 12 L36 24 Q60 20 84 24 L108 12 C110 42 108 66 100 84 Q88 106 60 106 Q32 106 20 84 C12 66 10 42 12 12 Z"
          fill={fill}
          strokeWidth={3.5 * weight}
        />

        {/* happy-squint eyes */}
        <g fill="none" strokeWidth={3.5 * weight}>
          <path className="cat-eye-l" d="M33 52 Q41 41 49 52" />
          <path className="cat-eye-r" d="M71 52 Q79 41 87 52" />
        </g>

        {/* nose: one small upturned curve */}
        <path d="M54 61 Q60 66 66 61" fill="none" strokeWidth={3 * weight} />

        {/* grin: teeth edge to edge, big front pair */}
        <g clipPath={`url(#${clipId})`}>
          <rect x="20" y="66" width="80" height="40" fill="#fff" stroke="none" />
          <path d="M45 66 V106 M60 66 V106 M75 66 V106" strokeWidth={2.5 * weight} />
        </g>
        <path d={GRIN} fill="none" strokeWidth={3.5 * weight} />

        {/* whiskers: three a side, crossing over the cheeks */}
        {whiskers && (
          <g strokeWidth={2.5 * weight}>
            <path d="M26 62 L2 56" />
            <path d="M26 66 L1 66" />
            <path d="M26 70 L3 76" />
            <path d="M94 62 L118 56" />
            <path d="M94 66 L119 66" />
            <path d="M94 70 L117 76" />
          </g>
        )}
      </g>
    </svg>
  )
}
