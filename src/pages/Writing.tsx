import { motion } from "framer-motion"
import ScrollReveal from "@/components/ScrollReveal"
import Footer from "@/components/footer"

const posts = [
  {
    title: "Improvisation and the Death (and Birth) of the Framework",
    href: "https://the-year-of.ghost.io/improvisation-and-the-death-and-birth-of-the-framework/",
    description: "On letting structure emerge through practice when frameworks fall apart. What jazz improvisation teaches about the moment your mental model stops working.",
    tags: ["Design + Jazz", "Frameworks"],
  },
  {
    title: "Vibe Coding and the Case for the Struggle",
    href: "https://the-year-of.ghost.io/vibe-coding-and-the-case-for-the-struggle/",
    description: "Why friction and intuition matter when building with AI tools. Speed is a feature until it isn't.",
    tags: ["AI + Tools", "Development"],
  },
  {
    title: "Lean User Research",
    href: "https://medium.com/iit-institute-of-design/lean-user-research-or-how-i-learned-to-do-research-when-trying-to-ship-1fdbbc0b9fa2",
    description: "Lightweight research methods when speed to ship is the constraint. How to get the signal you need without stopping everything.",
    tags: ["Research", "Product"],
  },
  {
    title: "Getting to Change",
    href: "https://uxdesign.cc/getting-to-change-27bc55b2aa4d",
    description: "How to nudge teams toward different decisions and outcomes without burning the room down.",
    tags: ["Leadership", "Facilitation"],
  },
  {
    title: "20-Minute Typeform Prototypes",
    href: "https://uxdesign.cc/20-minute-typeform-prototypes-e6997ad5b5bb",
    description: "Rapid prototyping flows with simple tools to learn faster and ship fewer wrong things.",
    tags: ["Prototyping", "Tools"],
  },
  {
    title: "First Lessons in Product Design. A Time Traveller's Account.",
    href: "https://medium.com/iit-institute-of-design/lessons-from-a-first-year-in-startup-product-design-a-time-travellers-account-69ce50a28ff1",
    description: "Reflections on early-stage design, tradeoffs, and growth. What I wish someone had told me.",
    tags: ["Career", "Reflection"],
  },
]

const topicBadgeColors: Record<string, { bg: string; color: string }> = {
  "Design + Jazz":  { bg: "var(--md-sys-color-tertiary-container)", color: "var(--md-sys-color-on-tertiary-container)" },
  "AI + Tools":     { bg: "var(--md-sys-color-primary-container)",  color: "var(--md-sys-color-on-primary-container)" },
  Research:         { bg: "var(--md-sys-color-secondary-container)", color: "var(--md-sys-color-on-secondary-container)" },
  Leadership:       { bg: "var(--md-sys-color-surface-variant)",     color: "var(--md-sys-color-on-surface-variant)" },
  Facilitation:     { bg: "var(--md-sys-color-surface-variant)",     color: "var(--md-sys-color-on-surface-variant)" },
  Frameworks:       { bg: "var(--md-sys-color-tertiary-container)", color: "var(--md-sys-color-on-tertiary-container)" },
  Development:      { bg: "var(--md-sys-color-primary-container)",  color: "var(--md-sys-color-on-primary-container)" },
  Product:          { bg: "var(--md-sys-color-secondary-container)", color: "var(--md-sys-color-on-secondary-container)" },
  Prototyping:      { bg: "var(--md-sys-color-secondary-container)", color: "var(--md-sys-color-on-secondary-container)" },
  Tools:            { bg: "var(--md-sys-color-surface-variant)",     color: "var(--md-sys-color-on-surface-variant)" },
  Career:           { bg: "var(--md-sys-color-surface-variant)",     color: "var(--md-sys-color-on-surface-variant)" },
  Reflection:       { bg: "var(--md-sys-color-surface-variant)",     color: "var(--md-sys-color-on-surface-variant)" },
}

function TagBadge({ tag }: { tag: string }) {
  const colors = topicBadgeColors[tag] ?? {
    bg: "var(--md-sys-color-surface-container)",
    color: "var(--md-sys-color-on-surface-variant)",
  }
  return (
    <span
      className="inline-block px-2.5 py-0.5 rounded text-xs font-medium"
      style={{ background: colors.bg, color: colors.color }}
    >
      {tag}
    </span>
  )
}

export default function WritingPage() {
  return (
    <>
      {/* ── Header ─────────────────────────────────────────────── */}
      <section
        className="relative pt-48 pb-16 px-6 sm:px-10 lg:px-16 overflow-hidden"
        style={{ background: "var(--md-sys-color-background)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 50% at 20% 70%, color-mix(in srgb, var(--md-sys-color-secondary-container) 35%, transparent), transparent)",
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p
              className="mb-3 uppercase tracking-widest text-xs font-semibold"
              style={{ color: "var(--md-sys-color-secondary)" }}
            >
              Thinking in public
            </p>
            <h1
              className="mb-4"
              style={{
                fontSize: "clamp(2rem, 5vw, 3rem)",
                lineHeight: 1.2,
                color: "var(--md-sys-color-on-surface)",
                fontFamily: "var(--md-sys-typescale-display-font)",
                fontWeight: "var(--md-sys-typescale-display-weight)",
                fontStyle: "var(--md-sys-typescale-display-style)",
                letterSpacing: "var(--md-sys-typescale-display-tracking)",
              }}
            >
              Writing
            </h1>
            <p
              className="max-w-xl"
              style={{
                fontSize: "var(--md-sys-typescale-title-large-size)",
                color: "var(--md-sys-color-on-surface-variant)",
                lineHeight: 1.65,
              }}
            >
              Essays on design, AI, creative practice, and the places they overlap.
              Goal: signal clear thinking, not promote services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Post list ──────────────────────────────────────────── */}
      <section
        className="pb-24 px-6 sm:px-10 lg:px-16"
        style={{ background: "var(--md-sys-color-background)" }}
      >
        <div className="max-w-4xl mx-auto">
          {posts.map((post, i) => (
            <ScrollReveal key={post.href} delay={0.08 + i * 0.07}>
              <a
                href={post.href}
                target="_blank"
                rel="noreferrer"
                className="group block py-8"
                style={{
                  borderBottom: "1px solid var(--md-sys-color-outline-variant)",
                  textDecoration: "none",
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {post.tags.map((tag) => (
                        <TagBadge key={tag} tag={tag} />
                      ))}
                    </div>
                    <h2
                      className="mb-2 font-sans font-semibold group-hover:underline underline-offset-4"
                      style={{
                        fontSize: "var(--md-sys-typescale-headline-small-size)",
                        lineHeight: 1.3,
                        color: "var(--md-sys-color-on-surface)",
                        textDecorationColor: "var(--md-sys-color-primary)",
                      }}
                    >
                      {post.title}
                    </h2>
                    <p
                      className="font-serif"
                      style={{
                        fontSize: "var(--md-sys-typescale-body-large-size)",
                        lineHeight: 1.65,
                        color: "var(--md-sys-color-on-surface-variant)",
                      }}
                    >
                      {post.description}
                    </p>
                  </div>
                  <span
                    className="material-symbols-outlined shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ fontSize: "20px", color: "var(--md-sys-color-primary)" }}
                  >
                    open_in_new
                  </span>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── Subscribe note ─────────────────────────────────────── */}
      <section
        className="py-16 px-6 sm:px-10 lg:px-16 text-center"
        style={{ background: "var(--md-sys-color-surface-container-low)" }}
      >
        <ScrollReveal delay={0.1}>
          <p
            className="mb-2"
            style={{
              fontSize: "var(--md-sys-typescale-title-medium-size)",
              color: "var(--md-sys-color-on-surface)",
              fontWeight: 500,
            }}
          >
            New essays go out occasionally.
          </p>
          <p
            style={{
              fontSize: "var(--md-sys-typescale-body-medium-size)",
              color: "var(--md-sys-color-on-surface-variant)",
            }}
          >
            No newsletter. No cadence. Just when something is worth saying.
          </p>
        </ScrollReveal>
      </section>

      <Footer />
    </>
  )
}
