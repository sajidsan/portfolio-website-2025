/* ──────────────────────────────────────────────────────────────
   SplitHeadline — the hero headline, split by an invisible slanted
   line that follows the pointer. Left of the line: the headline as set
   (filled, with its pen underline). Right of the line: the same
   words in outline only, no underline, like the construction
   drawing under the finished page. The 30° slant picks up the
   architectural grid of the hero.

   - The real <h1> is always in the DOM and readable. The outline
     copy is aria-hidden and ignores the pointer.
   - Mouse/trackpad only, and off with prefers-reduced-motion:
     touch and reduced-motion visitors see the plain filled headline.
   - The pointer is tracked across the whole window; the line passes
     through it and extends on its slant through the headline band.
     When the pointer leaves the window the line slides off the right
     edge, so the headline reads fully filled at rest.
   - Right of the line the band shows architectural grid paper, and the
     band's registration marks switch to ink outlines.
────────────────────────────────────────────────────────────── */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

const SLANT = Math.tan((30 * Math.PI) / 180) // horizontal shift per px of height
const EASE = 0.2 // follow speed per frame

export function SplitHeadline({
  filled,
  outline,
  className,
  style,
  bandRef,
}: {
  /** the headline as normally set */
  filled: ReactNode
  /** identical words, without decorations that should vanish on the outline side */
  outline: ReactNode
  className?: string
  style?: CSSProperties
  /** the element whose area tracks the pointer (the headline band) */
  bandRef: React.RefObject<HTMLElement | null>
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLHeadingElement>(null)
  const outRef = useRef<HTMLDivElement>(null)
  const paperRef = useRef<HTMLSpanElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)")
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setEnabled(fine.matches && !calm.matches)
    update()
    fine.addEventListener("change", update)
    calm.addEventListener("change", update)
    return () => {
      fine.removeEventListener("change", update)
      calm.removeEventListener("change", update)
    }
  }, [])

  useEffect(() => {
    const band = bandRef.current, wrap = wrapRef.current
    const fill = fillRef.current, out = outRef.current, paper = paperRef.current
    if (!enabled || !band || !wrap || !fill || !out || !paper) {
      if (fill) fill.style.clipPath = ""
      return
    }

    // Pointer position in the headline's own coordinates. The pointer is
    // tracked across the whole window: the line always passes through it
    // and extends, on its slant, down through the headline band.
    let target = { x: Infinity, y: 0 }, cur = { x: Infinity, y: 0 }
    let raf = 0
    const marks = Array.from(band.querySelectorAll<HTMLElement>(".reg-mark"))
    let client: { x: number; y: number } | null = null

    const restX = () => wrap.offsetWidth + (wrap.offsetHeight + 400) * SLANT + 80

    const paint = () => {
      const W = wrap.offsetWidth, H = wrap.offsetHeight
      const x = Number.isFinite(cur.x) ? cur.x : restX()
      // Line through (x, cur.y), leaning right as it rises: X(y) = x + (cur.y - y) * SLANT.
      const X = (y: number) => x + (cur.y - y) * SLANT
      // Extend well above and below the box so ascenders, descenders and the underline are covered.
      const top = -200, bot = H + 200
      const xt = X(top), xb = X(bot)
      fill.style.clipPath = `polygon(-400px ${top}px, ${xt}px ${top}px, ${xb}px ${bot}px, -400px ${bot}px)`
      out.style.clipPath = `polygon(${xt}px ${top}px, ${W + 400}px ${top}px, ${W + 400}px ${bot}px, ${xb}px ${bot}px)`

      // Grid paper covers the band; placed in the headline's coordinates.
      const b = band.getBoundingClientRect(), w = wrap.getBoundingClientRect()
      const bandTop = b.top - w.top, bandLeft = b.left - w.left

      paper.style.left = `${bandLeft}px`
      paper.style.top = `${bandTop}px`
      paper.style.width = `${b.width}px`
      paper.style.height = `${b.height}px`
      // same split, in the paper's own coordinates (its origin is the band's top-left)
      const pt = X(bandTop) - bandLeft, pb = X(bandTop + b.height) - bandLeft
      paper.style.clipPath = `polygon(${pt}px 0, ${b.width}px 0, ${b.width}px ${b.height}px, ${pb}px ${b.height}px)`

      // Registration marks right of the line go to outline, like the words.
      for (const m of marks) {
        const r = m.getBoundingClientRect()
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2
        m.classList.toggle("is-outline", cx > w.left + X(cy - w.top))
      }
    }

    const tick = () => {
      if (!Number.isFinite(cur.x)) cur = { x: restX(), y: target.y }
      const tx = Number.isFinite(target.x) ? target.x : restX()
      cur.x += (tx - cur.x) * EASE
      cur.y += (target.y - cur.y) * EASE
      paint()
      raf = Math.abs(tx - cur.x) > 0.3 || Math.abs(target.y - cur.y) > 0.3 ? requestAnimationFrame(tick) : 0
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }

    const aim = () => {
      if (!client) return
      const b = band.getBoundingClientRect()
      if (b.bottom < 0 || b.top > window.innerHeight) return // hero off screen: nothing to do
      const r = wrap.getBoundingClientRect()
      target = { x: client.x - r.left, y: client.y - r.top }
      kick()
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      client = { x: e.clientX, y: e.clientY }
      aim()
    }
    const onOut = (e: MouseEvent) => {
      if (e.relatedTarget) return // still inside the page
      client = null
      target = { x: Infinity, y: target.y }
      kick()
    }
    const onScroll = () => aim()
    const onResize = () => paint()

    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("mouseout", onOut)
    window.addEventListener("blur", onOut as EventListener)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)
    paint()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("mouseout", onOut)
      window.removeEventListener("blur", onOut as EventListener)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      fill.style.clipPath = ""
      marks.forEach((m) => m.classList.remove("is-outline"))
    }
  }, [enabled, bandRef])

  return (
    <div ref={wrapRef} className="relative">
      <h1 ref={fillRef} className={className} style={style}>
        {filled}
      </h1>
      {enabled && (
        <>
          {/* Grid paper under the outline side of the band; see .split-paper */}
          <span ref={paperRef} aria-hidden="true" className="split-paper" />
          <div ref={outRef} aria-hidden="true" className={`headline-outline absolute inset-0 ${className ?? ""}`} style={style}>
            {outline}
          </div>
        </>
      )}
    </div>
  )
}
