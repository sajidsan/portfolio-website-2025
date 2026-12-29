import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import ScrollReveal from "@/components/ScrollReveal"
import Footer from "@/components/footer"
import Approach from "@/components/Approach"
import ServicesListSection from "@/components/ServicesListSection"
import { Marker, Underline, SketchArrow } from "@/components/Sketch"
import { SplitHeadline } from "@/components/SplitHeadline"
import BlackoutPoem from "@/components/BlackoutPoem"
import { useRef } from "react"

const thinkingPosts = [
  {
    title: "Improvisation and the Death (and Birth) of the Framework",
    href: "https://the-year-of.ghost.io/improvisation-and-the-death-and-birth-of-the-framework/",
    tag: "Design + Jazz",
  },
  {
    title: "Vibe Coding and the Case for the Struggle",
    href: "https://the-year-of.ghost.io/vibe-coding-and-the-case-for-the-struggle/",
    tag: "AI + Tools",
  },
]

const LINKEDIN = "https://www.linkedin.com/in/sajidreshamwala"

export default function HomePage() {
  const headlineBand = useRef<HTMLDivElement>(null)
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────
          Built on a visible 4-column construction grid that continues
          up through the header. Registration marks frame the headline. */}
      <section className="relative w-full bg-white pt-16 px-6 sm:px-10 lg:px-16">
        <div className="grid-frame max-w-screen-2xl mx-auto">
          <div className="grid-cols-overlay" aria-hidden="true" />

          {/* Row A — crosshair + byline */}
          <div className="relative z-[1] grid-rule flex items-stretch h-20 sm:h-28">
            {/* Printer's crop mark: unboxed, thin, clearly not a control. Top-right, clear of the headshot */}
            <svg className="absolute right-3 top-3 hidden sm:block" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M6 6 H18 M12 0 V12" stroke="var(--ink)" strokeWidth="1" opacity="0.55" />
            </svg>
            <ScrollReveal delay={0.05} className="self-end">
              <div className="flex items-center gap-3 sm:gap-4 pl-4 sm:pl-5 pr-4 pb-3 sm:pb-4">
                {/* Headshot sits with the byline so the name has a face above the fold.
                    Left edge lines up with the headline; -2px optical overshoot for the circle. */}
                <img
                  src="/images/photo-me-288.png"
                  alt=""
                  width={72}
                  height={72}
                  className="shrink-0 w-12 h-12 sm:w-[72px] sm:h-[72px] -ml-0.5"
                  fetchPriority="high"
                />
                <p className="text-[18px] sm:text-[21px] leading-tight" style={{ color: "var(--fuchsia)" }}>
                  Collaborative product design, Sajid Reshamwala
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Row B — headline band */}
          <div ref={headlineBand} className="relative z-[1] grid-rule px-4 sm:px-5 pt-10 sm:pt-14 pb-8 sm:pb-10">
            <span className="reg-mark" style={{ top: 16, left: 16 }} aria-hidden="true" />
            <span className="reg-mark" style={{ top: 16, right: 16 }} aria-hidden="true" />
            <span className="reg-mark" style={{ bottom: 16, left: 16 }} aria-hidden="true" />
            <span className="reg-mark" style={{ bottom: 16, right: 16 }} aria-hidden="true" />

            <ScrollReveal delay={0.15}>
              <SplitHeadline
                bandRef={headlineBand}
                className="pt-2"
                style={{
                  fontSize: "clamp(3.6rem, 8.8vw, 10.5rem)",
                  lineHeight: 0.8,
                  color: "var(--ink)",
                }}
                filled={
                  <>
                    With AI, we can build tools{" "}
                    <Underline weight={4} delay={0.9}>nobody uses</Underline>{" "}
                    <span style={{ color: "var(--fuchsia)" }}>faster than ever.</span>
                  </>
                }
                outline={
                  <>
                    With AI, we can build tools{" "}
                    <span className="sketch-wrap">nobody uses</span>{" "}
                    <span style={{ color: "var(--fuchsia)" }}>faster than ever.</span>
                  </>
                }
              />
            </ScrollReveal>

            <ScrollReveal delay={0.25}>
              <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-x-6 gap-y-2 sm:flex sm:flex-wrap sm:gap-x-8">
                {["Co-design", "Workshops", "Working builds", "Research"].map((t) => (
                  <span key={t} className="mono-label">{t}</span>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Row C — pitch (cols 1–2) + proof and actions (col 4) */}
          <div className="relative z-[1] grid-rule grid grid-cols-1 lg:grid-cols-4">
            <div className="lg:col-span-2 px-4 sm:px-5 py-10 sm:py-14">
              <ScrollReveal delay={0.3}>
                <p
                  className="max-w-2xl"
                  style={{
                    fontSize: "clamp(1.3rem, 1.8vw, 1.6rem)",
                    lineHeight: 1.32,
                    color: "var(--ink)",
                  }}
                >
                  I join your team at kickoff and we focus on the people
                  it's for,{" "}
                  <Marker>so what you ship gets used.</Marker>
                </p>
              </ScrollReveal>
            </div>

            <div className="lg:col-start-3 lg:col-span-2 flex flex-col justify-end gap-4 px-4 sm:px-5 pb-10 sm:pb-14 lg:pt-14">
              <ScrollReveal delay={0.45}>
                <p className="mono-label mb-4" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
                  10 yrs designing digital products · 6 at Google
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Button asChild size="lg">
                    <Link to="/services">How I work <span aria-hidden="true">→</span></Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/work">Past work</Link>
                  </Button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Credibility band ───────────────────────────────────── */}
      <section className="relative overflow-hidden px-6 sm:px-10 lg:px-16 py-14 sm:py-20" style={{ background: "var(--blue)" }}>
        <div className="relative max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-0 items-start">
          <ScrollReveal delay={0.05}>
            <p className="kicker pt-2 lg:pl-5" style={{ color: "#fff" }}>At Google</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1} className="lg:col-span-3 lg:pl-5">
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "clamp(1.9rem, 3.2vw, 3rem)",
                lineHeight: 1.02,
                color: "#fff",
                maxWidth: "34ch",
              }}
            >
              I co-designed the co-creation program behind{" "}
              <Underline color="var(--orange)" weight={10} delay={0.5}>Bard and Gemini</Underline> and helped
              ship Relay. Over eighteen months I ran twelve of those engagements, then
              turned the method into a playbook other teams used to run their own.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── The Approach (principles) ──────────────────────────── */}
      <Approach />

      {/* ── How engagements work ───────────────────────────────── */}
      <ServicesListSection />

      {/* ── Thinking in public ─────────────────────────────────── */}
      <section className="py-20 sm:py-28 px-6 sm:px-10 lg:px-16 bg-white">
        <div className="max-w-screen-2xl mx-auto">
          <ScrollReveal delay={0.1}>
            <div
              className="flex flex-wrap items-end justify-between gap-6 pb-6 mb-2"
              style={{ borderBottom: "2px solid var(--ink)" }}
            >
              <div>
                <p className="kicker mb-3">Thinking in public</p>
                <h2 style={{ fontSize: "var(--md-sys-typescale-headline-medium-size)", color: "var(--ink)" }}>
                  Ideas I'm <Marker>working through</Marker>
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <SketchArrow className="hidden sm:block w-24 h-12" color="var(--orange)" />
                <Button asChild variant="ghost" className="px-0">
                  <Link to="/writing"><span>All essays <span aria-hidden="true">→</span></span></Link>
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <div>
            {thinkingPosts.map((post, i) => (
              <ScrollReveal key={post.href} delay={0.2 + i * 0.1}>
                <a
                  href={post.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid grid-cols-1 sm:grid-cols-[180px_1fr_auto] items-baseline gap-2 sm:gap-8 py-6 sm:py-8"
                  style={{
                    borderBottom: "1px solid var(--md-sys-color-outline-variant)",
                    textDecoration: "none",
                  }}
                >
                  <span className="kicker">{post.tag}</span>
                  <span
                    className="text-balance transition-colors duration-150 group-hover:text-[var(--fuchsia)]"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: "clamp(2.25rem, 5vw, 4.5rem)",
                      lineHeight: 0.88,
                      color: "var(--ink)",
                    }}
                  >
                    {post.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                  <span
                    className="hidden sm:inline transition-transform duration-150 group-hover:translate-x-1 group-hover:-translate-y-1"
                    style={{ fontSize: "1.75rem", color: "var(--fuchsia)" }}
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Blackout poem: secondary motion, plays on its own ───── */}
      <BlackoutPoem />

      {/* ── CTA strip ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-20 sm:py-28 px-6 sm:px-10 lg:px-16" style={{ background: "var(--fuchsia)", color: "#fff" }}>
        {/* Topographic contours: mapping the terrain before you build. Lighter fuchsia, decorative. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "url(/images/topo.svg)", backgroundSize: "cover", backgroundPosition: "center" }}
        />
        <div className="relative max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10 items-end">
          <ScrollReveal delay={0.1}>
            <p className="kicker mb-4" style={{ color: "#fff", opacity: 0.85 }}>Let's talk</p>
            <h2 style={{ fontSize: "clamp(4rem, 11vw, 11rem)", lineHeight: 0.8, color: "#fff" }}>
              About to build something expensive?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="mb-8 max-w-md" style={{ fontSize: "1.25rem", lineHeight: 1.4 }}>
              Worth a conversation before you do. I take on a small number of
              engagements at a time: discovery, workshops, and design-led builds.
            </p>
            <Button asChild variant="secondary" size="lg">
              <a href={LINKEDIN} target="_blank" rel="noreferrer" data-sound-external="linkedin">
                Start a conversation <span aria-hidden="true">→</span><span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Button>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </>
  )
}
