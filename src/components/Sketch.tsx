/* ──────────────────────────────────────────────────────────────
   Sketch — the hand-drawn annotation layer.
   The site is set like a printed page; these are the pen and marker
   marks a designer leaves on the proof. They bridge to the
   sketchnote style of the blog without imitating its lettering.
   Use sparingly: one mark per moment, more as you approach Writing.
────────────────────────────────────────────────────────────── */
import { motion, useReducedMotion } from "framer-motion"
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"

const draw = (reduce: boolean | null, delay = 0) =>
  reduce
    ? { initial: { pathLength: 1 }, whileInView: { pathLength: 1 } }
    : {
        initial: { pathLength: 0 },
        whileInView: { pathLength: 1 },
        viewport: { once: true, amount: 0.8 },
        transition: { duration: 0.7, delay, ease: [0.65, 0, 0.35, 1] as const },
      }

/* Rough marker swash behind text. Pure CSS (see .marker in index.css)
   so it wraps across lines cleanly. The inner span lifts the text above
   every line's swash: where swashes overlap they darken, like real
   highlighter ink, but they never veil the letters. */
export function Marker({ children }: { children: ReactNode }) {
  return <span className="marker"><span className="marker-ink">{children}</span></span>
}

/* Loose two-pass pen underline.
   Drawn as a background on the inline text (not a box around it), with
   box-decoration-break: clone, so when the phrase wraps each line gets its
   own stroke. It draws in left to right once it scrolls into view. The SVG
   is a data URI, so a var(--token) color is resolved to its value first. */
const UNDERLINE_PATHS = [
  { d: "M3 11 C70 5 150 6 297 8", w: 1 },
  { d: "M18 19 C100 13 200 15 284 14", w: 0.8 },
]

export function Underline({
  children,
  color = "var(--ink)",
  weight = 3,
  delay = 0.4,
}: {
  children: ReactNode
  color?: string
  weight?: number
  delay?: number
}) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const [ink, setInk] = useState<string | null>(null)
  const [drawn, setDrawn] = useState(false)

  useLayoutEffect(() => {
    const m = color.match(/^var\((--[\w-]+)\)$/)
    const el = ref.current
    setInk(m && el ? getComputedStyle(el).getPropertyValue(m[1]).trim() || "#111" : color)
  }, [color])

  useEffect(() => {
    if (reduce) { setDrawn(true); return }
    const el = ref.current
    if (!el) return
    let t = 0
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { t = window.setTimeout(() => setDrawn(true), delay * 1000); io.disconnect() }
    }, { threshold: 0.8 })
    io.observe(el)
    return () => { io.disconnect(); window.clearTimeout(t) }
  }, [reduce, delay])

  const svg = ink
    ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 24" preserveAspectRatio="none">` +
      UNDERLINE_PATHS.map((p) =>
        `<path d="${p.d}" fill="none" stroke="${ink}" stroke-width="${weight * p.w}" stroke-linecap="round"/>`).join("") +
      `</svg>`
    : null

  return (
    <span
      ref={ref}
      className="sketch-underline-text"
      style={{
        backgroundImage: svg ? `url("data:image/svg+xml,${encodeURIComponent(svg)}")` : undefined,
        backgroundSize: `${drawn ? 100 : 0}% 0.2em`,
        transition: reduce ? "none" : "background-size 0.75s cubic-bezier(0.65, 0, 0.35, 1)",
      }}
    >
      {children}
    </span>
  )
}

/* Open-ended loop drawn around a word or phrase. */
export function Circled({
  children,
  color = "var(--ink)",
  weight = 2.5,
  delay = 0.3,
}: {
  children: ReactNode
  color?: string
  weight?: number
  delay?: number
}) {
  const reduce = useReducedMotion()
  return (
    <span className="sketch-wrap">
      {children}
      <svg className="sketch-circle" viewBox="0 0 260 70" preserveAspectRatio="none" aria-hidden="true">
        <motion.path
          d="M28 12 C80 0 200 2 238 20 C262 34 236 60 150 64 C70 67 8 58 6 38 C4 20 50 8 118 6"
          fill="none" stroke={color} strokeWidth={weight} strokeLinecap="round"
          {...draw(reduce, delay)}
        />
      </svg>
    </span>
  )
}

/* Curly hand-drawn arrow, pointing right. */
export function SketchArrow({
  color = "var(--ink)",
  className,
  delay = 0.2,
}: {
  color?: string
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden="true" style={{ overflow: "visible" }}>
      <motion.path
        d="M4 40 C20 8 48 6 52 26 C55 42 34 44 38 28 C44 10 80 22 110 30"
        fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
        {...draw(reduce, delay)}
      />
      <motion.path
        d="M96 18 L112 30 L95 40"
        fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
        {...draw(reduce, delay + 0.6)}
      />
    </svg>
  )
}
