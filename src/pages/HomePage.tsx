import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import ScrollReveal from "@/components/ScrollReveal"
import Footer from "@/components/footer"
import Approach from "@/components/Approach"
import ServicesListSection from "@/components/ServicesListSection"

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

export default function HomePage() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section
        className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-48 pb-24 px-6 sm:px-10 lg:px-16"
        style={{ background: "var(--md-sys-color-background)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 60% 40%, color-mix(in srgb, var(--md-sys-color-primary-container) 40%, transparent), transparent)",
          }}
        />

        <div className="relative z-10 max-w-4xl w-full mx-auto">
          <ScrollReveal delay={0.05}>
            <p
              className="mb-5 uppercase tracking-widest text-xs font-semibold"
              style={{ color: "var(--md-sys-color-secondary)", letterSpacing: "0.12em" }}
            >
              Double Mellow
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <motion.h1
              className="leading-tight mb-6"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4rem)",
                lineHeight: 1.1,
                color: "var(--md-sys-color-on-surface)",
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              Most companies are building AI tools nobody uses.
            </motion.h1>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p
              className="mb-4 max-w-2xl"
              style={{
                fontSize: "var(--md-sys-typescale-title-large-size)",
                lineHeight: 1.6,
                color: "var(--md-sys-color-on-surface-variant)",
                fontFamily: "var(--md-sys-typescale-body-font)",
              }}
            >
              I find out what people actually need before your team commits six months to building it. Research, facilitation, and working prototypes, so the decision gets made with evidence instead of momentum.
            </p>
            <p
              className="mb-10 max-w-2xl"
              style={{
                fontSize: "var(--md-sys-typescale-body-large-size)",
                lineHeight: 1.6,
                color: "var(--md-sys-color-on-surface-variant)",
                fontFamily: "var(--md-sys-typescale-body-font)",
              }}
            >
              Ten years designing AI products, including four at Google. Durham, NC.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.45}>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link to="/services">How I work</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/work">Past work</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Credibility line ───────────────────────────────────── */}
      <section
        className="py-16 px-6 sm:px-10 lg:px-16"
        style={{
          background: "var(--md-sys-color-surface-container)",
          borderTop: "1px solid var(--md-sys-color-outline-variant)",
          borderBottom: "1px solid var(--md-sys-color-outline-variant)",
        }}
      >
        <ScrollReveal delay={0.1}>
          <p
            className="max-w-3xl mx-auto text-center"
            style={{
              fontSize: "var(--md-sys-typescale-title-large-size)",
              lineHeight: 1.65,
              color: "var(--md-sys-color-on-surface)",
              fontFamily: "var(--md-sys-typescale-body-font)",
            }}
          >
            At Google I co-designed the co-creation program behind Bard and Gemini and helped ship Relay. Twelve engagements across eighteen months, and the process other teams used to run their own.
          </p>
        </ScrollReveal>
      </section>

      {/* ── The Approach (principles) ──────────────────────────── */}
      <Approach />

      {/* ── How engagements work ───────────────────────────────── */}
      <ServicesListSection />

      {/* ── Thinking in public ─────────────────────────────────── */}
      <section
        className="py-24 px-6 sm:px-10 lg:px-16"
        style={{ background: "var(--md-sys-color-surface-container-low)" }}
      >
        <div className="max-w-6xl mx-auto">
          <ScrollReveal delay={0.1}>
            <p
              className="mb-2 uppercase tracking-widest text-xs font-semibold"
              style={{ color: "var(--md-sys-color-secondary)" }}
            >
              Thinking in public
            </p>
            <h2
              className="mb-4 font-sans font-semibold"
              style={{
                fontSize: "var(--md-sys-typescale-headline-medium-size)",
                lineHeight: "var(--md-sys-typescale-headline-medium-line-height)",
                color: "var(--md-sys-color-on-surface)",
              }}
            >
              Ideas I'm working through
            </h2>
            <p
              className="mb-12 max-w-xl"
              style={{
                color: "var(--md-sys-color-on-surface-variant)",
                fontSize: "var(--md-sys-typescale-body-large-size)",
                lineHeight: 1.7,
              }}
            >
              Essays on design, AI, and the odd overlap between jazz improvisation and product strategy.
            </p>
          </ScrollReveal>

          <div className="flex flex-col gap-4 max-w-2xl">
            {thinkingPosts.map((post, i) => (
              <ScrollReveal key={post.href} delay={0.2 + i * 0.1}>
                <a
                  href={post.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start justify-between gap-4 p-5 group"
                  style={{
                    background: "var(--md-sys-color-surface)",
                    borderRadius: "var(--md-sys-shape-corner-medium)",
                    border: "1px solid var(--md-sys-color-outline-variant)",
                    textDecoration: "none",
                    transition: "box-shadow 200ms",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      "var(--md-sys-elevation-level1)"
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "none"
                  }}
                >
                  <div>
                    <span
                      className="inline-block mb-2 px-2 py-0.5 rounded text-xs font-medium"
                      style={{
                        background: "var(--md-sys-color-tertiary-container)",
                        color: "var(--md-sys-color-on-tertiary-container)",
                      }}
                    >
                      {post.tag}
                    </span>
                    <p
                      className="font-medium"
                      style={{
                        fontSize: "var(--md-sys-typescale-title-medium-size)",
                        color: "var(--md-sys-color-on-surface)",
                        lineHeight: 1.4,
                      }}
                    >
                      {post.title}
                    </p>
                  </div>
                  <span
                    className="material-symbols-outlined shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ fontSize: "20px", color: "var(--md-sys-color-primary)" }}
                  >
                    open_in_new
                  </span>
                </a>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.5}>
            <div className="mt-8 flex justify-start">
              <Button asChild variant="ghost">
                <Link to="/writing">All essays <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── CTA strip ──────────────────────────────────────────── */}
      <section
        className="py-20 px-6 sm:px-10 lg:px-16 text-center"
        style={{
          background: "var(--md-sys-color-primary)",
          color: "var(--md-sys-color-on-primary)",
        }}
      >
        <ScrollReveal delay={0.1}>
          <p
            className="mb-2 uppercase tracking-widest text-xs font-semibold opacity-70"
          >
            Let's talk
          </p>
          <h2
            className="mb-4"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              lineHeight: 1.2,
              color: "var(--md-sys-color-on-primary)",
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            About to build something expensive?
          </h2>
          <p
            className="mb-10 max-w-md mx-auto opacity-80"
            style={{
              fontSize: "var(--md-sys-typescale-body-large-size)",
              lineHeight: 1.7,
              fontFamily: "var(--md-sys-typescale-body-font)",
            }}
          >
            Worth a conversation before you do. I take on a small number of engagements at a time: discovery, workshops, and design-led builds.
          </p>
          <Button asChild variant="secondary" size="lg">
            <a
              href="https://www.linkedin.com/in/sajidreshamwala"
              target="_blank"
              rel="noreferrer"
              data-sound-external="linkedin"
            >
              Start a conversation
            </a>
          </Button>
        </ScrollReveal>
      </section>

      <Footer />
    </>
  )
}
