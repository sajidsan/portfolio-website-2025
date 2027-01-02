/* ──────────────────────────────────────────────────────────────
   BlackoutPoem — a found poem, made the way you make one with a
   newspaper and a marker. A short passage on why we build at all is
   blacked out until only the idea underneath is left.

   The pointer is the marker. Every struck word before the pen in
   reading order is blacked out: lines above the pen fully, and on the
   pen's own line each bar fills up to the pen's x. Pen below the poem:
   all struck. Pen above: the brief comes back.
   - Mouse/trackpad: the pen is the cursor, anywhere on the page.
   - Touch (no cursor): the pen is a line 60% down the screen, so
     scrolling does the striking.
   - Words in [brackets] survive. Each bar is a little uneven (--h/--y).
   - prefers-reduced-motion: shows the finished poem.
   - Screen readers get a plain description; the visual text is aria-hidden.
────────────────────────────────────────────────────────────── */
import { useEffect, useRef } from "react"
import { useReducedMotion } from "framer-motion"

const BRIEF =
  "Nobody needs more software. The only reason to build anything is to make a real person's day a " +
  "little better, so every product decision is quietly a bet about someone's life. When a team is " +
  "[building]\u00a0[for]\u00a0[use] instead of for the roadmap or the demo, the questions change: who is this " +
  "for, what gets in their way, and what would actually help. Time spent with the people we're " +
  "building for isn't a detour from the work. It [means]\u00a0[building] the right thing first, finding " +
  "the places where we can add real value to their lives, and getting there a lot [faster.] " +
  "Everything else is just features."

const POEM = "building for use means building faster"

// Small deterministic jitter so every bar looks hand-laid but renders the same each time.
const jitter = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}

export default function BlackoutPoem() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const paraRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const para = paraRef.current
    if (!para) return
    const bars = Array.from(para.querySelectorAll<HTMLSpanElement>(".bo-word"))
    const finish = () => bars.forEach((b) => b.style.setProperty("--f", "1"))
    if (reduce) { finish(); return }

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    let pen: { x: number; y: number } | null = null // client coords
    let raf = 0

    const paint = () => {
      raf = 0
      const vh = window.innerHeight
      // touch: a virtual pen at the right edge, 60% down the screen
      const at = fine ? pen : { x: window.innerWidth, y: vh * 0.6 }
      if (!at) return
      for (const b of bars) {
        const r = b.getBoundingClientRect()
        const f = at.y >= r.bottom ? 1 : at.y < r.top ? 0 : Math.min(1, Math.max(0, (at.x - r.left) / r.width))
        b.style.setProperty("--f", f.toFixed(3))
        // the short bar only makes sense when the surviving word is on the same line
        if (b.dataset.bk) {
          const next = b.nextElementSibling?.getBoundingClientRect()
          b.classList.toggle("bo-before-keep", !!next && Math.abs(next.top - r.top) < 2)
        }
      }
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(paint) }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      pen = { x: e.clientX, y: e.clientY }
      kick()
    }

    if (fine) window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("scroll", kick, { passive: true })
    window.addEventListener("resize", kick)
    kick()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("scroll", kick)
      window.removeEventListener("resize", kick)
    }
  }, [reduce])

  const words = BRIEF.split(" ")

  return (
    <section className="w-full bg-white px-6 sm:px-10 lg:px-16 py-20 sm:py-28 lg:py-44">
      <div className="max-w-screen-2xl mx-auto flex justify-center">
        <div ref={ref} style={{ width: "100%", maxWidth: "54ch", fontSize: "clamp(1.05rem, 1.35vw, 1.3rem)" }}>
          <p className="sr-only">
            A short passage on why we build, blacked out with a marker until one sentence remains: {POEM}.
          </p>
          <p
            ref={paraRef}
            aria-hidden="true"
            className="blackout"
            style={{
              lineHeight: 1.55, color: "var(--ink)" }}
          >
            {words.map((raw, i) => {
              const keep = raw.startsWith("[")
              const word = raw.replace(/[[\]]/g, "")
              const last = i === words.length - 1
              if (keep) {
                return <span key={i} className="bo-keep">{word}{last ? "" : " "}</span>
              }
              // a bar right before a surviving word stops short of the space, so the gap
              // only opens once the marker is down (no tell-tale double spaces before)
              const beforeKeep = !last && words[i + 1].startsWith("[")
              return (
                <span
                  key={i}
                  className={beforeKeep ? "bo-word bo-before-keep" : "bo-word"}
                  data-bk={beforeKeep ? "1" : undefined}
                  style={{
                    ["--h" as string]: `${1.1 + jitter(i, 2) * 0.1}em`,
                    ["--y" as string]: `${52 + jitter(i, 3) * 8}%`,
                  }}
                >
                  {word}{last ? "" : " "}
                </span>
              )
            })}
          </p>
        </div>
      </div>
    </section>
  )
}
