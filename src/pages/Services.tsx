import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import ScrollReveal from "@/components/ScrollReveal"
import Footer from "@/components/footer"

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="mb-3 uppercase tracking-widest text-xs font-semibold"
      style={{ color: "var(--md-sys-color-secondary)" }}
    >
      {children}
    </p>
  )
}

function ServiceDetail({
  id,
  icon,
  title,
  tagline,
  pricing,
  body,
  bullets,
  accent,
}: {
  id: string
  icon: string
  title: string
  tagline: string
  pricing: string
  body: string
  bullets: string[]
  accent: string
}) {
  return (
    <ScrollReveal delay={0.15}>
      <section
        id={id}
        className="py-16 px-6 sm:px-10 lg:px-16 scroll-mt-24"
        style={{ background: accent }}
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-[1fr_2fr] gap-10 items-start">
          {/* Left col */}
          <div>
            <span
              className="material-symbols-outlined mb-5 block"
              style={{
                fontSize: "40px",
                color: "var(--md-sys-color-primary)",
                fontVariationSettings: "'FILL' 0, 'wght' 200, 'GRAD' 0, 'opsz' 40",
              }}
            >
              {icon}
            </span>
            <h2
              className="mb-2 font-sans font-semibold"
              style={{
                fontSize: "var(--md-sys-typescale-headline-small-size)",
                color: "var(--md-sys-color-on-surface)",
              }}
            >
              {title}
            </h2>
            <p
              className="mb-4"
              style={{
                fontSize: "var(--md-sys-typescale-body-medium-size)",
                color: "var(--md-sys-color-on-surface-variant)",
                fontStyle: "italic",
              }}
            >
              {tagline}
            </p>
            <p
              className="font-semibold text-sm"
              style={{ color: "var(--md-sys-color-primary)" }}
            >
              {pricing}
            </p>
          </div>

          {/* Right col */}
          <div>
            <p
              className="mb-6"
              style={{
                fontSize: "var(--md-sys-typescale-body-large-size)",
                lineHeight: 1.75,
                color: "var(--md-sys-color-on-surface)",
              }}
            >
              {body}
            </p>
            <ul className="space-y-3">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined shrink-0 mt-0.5"
                    style={{
                      fontSize: "18px",
                      color: "var(--md-sys-color-primary)",
                      fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 18",
                    }}
                  >
                    check_circle
                  </span>
                  <span
                    style={{
                      fontSize: "var(--md-sys-typescale-body-medium-size)",
                      color: "var(--md-sys-color-on-surface-variant)",
                    }}
                  >
                    {b}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </ScrollReveal>
  )
}

export default function ServicesPage() {
  return (
    <>
      {/* ── Page header ───────────────────────────────────────── */}
      <section
        className="relative pt-48 pb-20 px-6 sm:px-10 lg:px-16 overflow-hidden"
        style={{ background: "var(--md-sys-color-background)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 30% 60%, color-mix(in srgb, var(--md-sys-color-primary-container) 35%, transparent), transparent)",
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.div {...fadeUp}>
            <SectionLabel>Services</SectionLabel>
            <h1
              className="mb-6"
              style={{
                fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
                lineHeight: 1.15,
                color: "var(--md-sys-color-on-surface)",
                fontFamily: "var(--md-sys-typescale-display-font)",
                fontWeight: "var(--md-sys-typescale-display-weight)",
                fontStyle: "var(--md-sys-typescale-display-style)",
                letterSpacing: "var(--md-sys-typescale-display-tracking)",
              }}
            >
              The gap between "we have a problem" and "we know what to build" is
              usually a research and strategy problem.
            </h1>
            <p
              className="max-w-2xl"
              style={{
                fontSize: "var(--md-sys-typescale-title-large-size)",
                color: "var(--md-sys-color-on-surface-variant)",
                lineHeight: 1.65,
              }}
            >
              That's where I come in. Three ways to work together. Pick the one
              that fits where you are.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Service: Advisory ──────────────────────────────────── */}
      <ServiceDetail
        id="advisory"
        icon="psychology"
        title="Strategy & Advisory"
        tagline="A thinking partner who sees the problem clearly from the outside."
        pricing="Advisory retainers $3k–$10k/mo · Project engagements $20k–$50k"
        accent="var(--md-sys-color-surface)"
        body="Most organizations have no shortage of smart, capable people. What they often lack is someone who can see the whole picture from outside the building, name what's not working, and say clearly what needs to change. I work with founders, product leaders, and design teams as that person."
        bullets={[
          "Weekly or biweekly strategy calls and async support",
          "Design and AI strategy for product direction",
          "Feedback on roadmaps, positioning, and team structure",
          "Design leadership coaching and org design",
          "Workshop design and facilitation",
        ]}
      />

      <div style={{ height: "1px", background: "var(--md-sys-color-outline-variant)" }} />

      {/* ── Service: Workshops ─────────────────────────────────── */}
      <ServiceDetail
        id="workshops"
        icon="present_to_all"
        title="Workshop Facilitation"
        tagline="Leave with a clear direction and next steps. Not a wall of Post-its."
        pricing="$8k–$15k per workshop"
        accent="var(--md-sys-color-surface-container-low)"
        body="I design and facilitate workshops that move teams from fog to clarity. Not the kind where everyone fills sticky notes for three hours and leaves more confused than when they arrived. The kind where you define the right problem, generate real options, and leave knowing what to do next."
        bullets={[
          "Half-day, full-day, or multi-day formats",
          "Discovery and problem definition workshops",
          "AI strategy and product direction sessions",
          "Design sprint facilitation",
          "Team alignment and decision-making workshops",
        ]}
      />

      <div style={{ height: "1px", background: "var(--md-sys-color-outline-variant)" }} />

      {/* ── Service: Internal Tools ────────────────────────────── */}
      <ServiceDetail
        id="tools"
        icon="construction"
        title="Design-Led Internal Tools"
        tagline="Figure out what to build. Then build it."
        pricing="$20k–$60k+ per engagement"
        accent="var(--md-sys-color-surface)"
        body="Software is cheap to build. The hard part is figuring out what to build. Most organizations are running critical workflows on spreadsheets, Slack threads, and decade-old enterprise software, not because they can't build better, but because no one has defined the problem clearly enough. I conduct UX research and design strategy to define the right solution, then build it using modern AI-assisted development tools. You get a clean, scoped deliverable, not an ongoing product to maintain."
        bullets={[
          "UX research and stakeholder interviews to define the right problem",
          "Design strategy and solution architecture",
          "Build with AI-assisted tooling (Cursor, Lovable, Retool, etc.)",
          "Handoff with documentation and training",
          "Ideal for logistics, manufacturing, professional services, and healthcare orgs",
          "Strong fit if workflows still live in spreadsheets and Slack",
        ]}
      />

      {/* ── Revenue model note ─────────────────────────────────── */}
      <section
        className="py-20 px-6 sm:px-10 lg:px-16"
        style={{ background: "var(--md-sys-color-surface-container-low)" }}
      >
        <div className="max-w-4xl mx-auto">
          <ScrollReveal delay={0.1}>
            <div
              className="p-8 sm:p-10"
              style={{
                background: "var(--md-sys-color-surface)",
                borderRadius: "var(--md-sys-shape-corner-extra-large)",
                border: "1px solid var(--md-sys-color-outline-variant)",
              }}
            >
              <h3
                className="mb-5 font-sans font-semibold"
                style={{
                  fontSize: "var(--md-sys-typescale-title-large-size)",
                  color: "var(--md-sys-color-on-surface)",
                }}
              >
                How I typically structure a year
              </h3>
              <div
                className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6 font-mono text-sm"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              >
                {[
                  { label: "5 strategy engagements", value: "× $40k", total: "$200k" },
                  { label: "3 advisory retainers", value: "× $60k/yr", total: "$180k" },
                  { label: "Workshops + talks", value: "", total: "$100k+" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="p-4"
                    style={{
                      background: "var(--md-sys-color-surface-container)",
                      borderRadius: "var(--md-sys-shape-corner-medium)",
                    }}
                  >
                    <p
                      className="text-xs mb-1"
                      style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                    >
                      {row.label}
                    </p>
                    {row.value && (
                      <p className="text-xs mb-1" style={{ color: "var(--md-sys-color-outline)" }}>
                        {row.value}
                      </p>
                    )}
                    <p
                      className="text-base font-semibold"
                      style={{ color: "var(--md-sys-color-primary)" }}
                    >
                      {row.total}
                    </p>
                  </div>
                ))}
              </div>
              <p
                className="text-sm"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              >
                I work with a small number of clients (typically 5–10), not a large pipeline.
                That means I stay engaged long enough to actually move the needle.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section
        className="py-20 px-6 sm:px-10 lg:px-16 text-center"
        style={{
          background: "var(--md-sys-color-primary)",
          color: "var(--md-sys-color-on-primary)",
        }}
      >
        <ScrollReveal delay={0.1}>
          <h2
            className="mb-4"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              lineHeight: 1.2,
              color: "var(--md-sys-color-on-primary)",
              fontFamily: "var(--md-sys-typescale-display-font)",
              fontWeight: "var(--md-sys-typescale-display-weight)",
              fontStyle: "var(--md-sys-typescale-display-style)",
              letterSpacing: "var(--md-sys-typescale-display-tracking)",
            }}
          >
            Working on something that needs this kind of thinking?
          </h2>
          <p
            className="mb-10 max-w-sm mx-auto opacity-80"
            style={{ fontSize: "var(--md-sys-typescale-body-large-size)" }}
          >
            Start with a conversation. No pitch deck required.
          </p>
          <Button asChild variant="secondary" size="lg">
            <a
              href="https://www.linkedin.com/in/sajidreshamwala"
              target="_blank"
              rel="noreferrer"
              data-sound-external="linkedin"
            >
              Connect on LinkedIn
            </a>
          </Button>
        </ScrollReveal>
      </section>

      <Footer />
    </>
  )
}
