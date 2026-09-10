import { useState } from "react"
import { motion } from "framer-motion"
import ScrollReveal from "@/components/ScrollReveal"

const engagements = [
  {
    label: "Discovery",
    tagline: "Two to four weeks. Research and facilitation to define the real problem and pressure-test what you're about to build. Ends with a decision your team can act on, not a deck.",
  },
  {
    label: "Workshop",
    tagline: "A single high-stakes session, designed and run. For teams that are stuck, misaligned, or about to spend a lot of money on the wrong thing.",
  },
  {
    label: "Design-led build",
    tagline: "Discovery, then a working prototype in your hands. For when the answer needs to be seen and used before anyone commits engineering time.",
  },
]

function EngagementRow({ eng, index }: { eng: typeof engagements[0]; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <ScrollReveal delay={0.1 + index * 0.08}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          style={{
            borderTop: "1px solid var(--md-sys-color-outline-variant)",
            padding: "clamp(1.25rem, 2.5vw, 1.75rem) 0",
            background: hovered ? "var(--md-sys-color-surface-container)" : "transparent",
            transition: "background 180ms ease",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.5rem, 3.5vw, 2.75rem)",
                lineHeight: 1.1,
                color: hovered
                  ? "var(--md-sys-color-primary)"
                  : "var(--md-sys-color-on-surface)",
                transition: "color 180ms ease",
                flex: 1,
              }}
            >
              {eng.label}
            </span>

            <motion.span
              className="material-symbols-outlined"
              animate={{ x: hovered ? 0 : -8, opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              style={{
                fontSize: "clamp(1.25rem, 2vw, 1.75rem)",
                color: "var(--md-sys-color-primary)",
                fontVariationSettings: "'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24",
                flexShrink: 0,
              }}
            >
              arrow_forward
            </motion.span>
          </div>

          <p
            style={{
              marginTop: "0.35rem",
              fontSize: "var(--md-sys-typescale-body-medium-size)",
              lineHeight: 1.6,
              color: "var(--md-sys-color-on-surface-variant)",
              maxWidth: "56ch",
            }}
          >
            {eng.tagline}
          </p>
        </div>
      </div>
    </ScrollReveal>
  )
}

export default function ServicesListSection() {
  return (
    <section
      className="py-24 px-6 sm:px-10 lg:px-16"
      style={{ background: "var(--md-sys-color-surface-container-low)" }}
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal delay={0.05}>
          <p
            className="mb-2 uppercase tracking-widest text-xs font-semibold"
            style={{ color: "var(--md-sys-color-secondary)" }}
          >
            How I work
          </p>
          <h2
            className="mb-10 font-sans font-semibold"
            style={{
              fontSize: "var(--md-sys-typescale-headline-medium-size)",
              lineHeight: "var(--md-sys-typescale-headline-medium-line-height)",
              color: "var(--md-sys-color-on-surface)",
            }}
          >
            Three ways in
          </h2>
        </ScrollReveal>

        <div>
          {engagements.map((eng, i) => (
            <EngagementRow key={eng.label} eng={eng} index={i} />
          ))}
          <div style={{ borderTop: "1px solid var(--md-sys-color-outline-variant)" }} />
        </div>

        <ScrollReveal delay={0.4}>
          <p
            className="mt-8"
            style={{
              fontSize: "var(--md-sys-typescale-body-medium-size)",
              color: "var(--md-sys-color-on-surface-variant)",
              lineHeight: 1.6,
            }}
          >
            Engagements are scoped per project. Most start with a call and a rough range within a day.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
