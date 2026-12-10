import { useState } from "react"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import ScrollReveal from "@/components/ScrollReveal"

const engagements = [
  {
    label: "Discovery",
    color: "var(--fuchsia)",
    tagline: "Two to four weeks. Design research and facilitation to define the real problem and pressure-test what you're about to build. Ends with a decision your team can act on.",
  },
  {
    label: "Workshop",
    color: "var(--blue)",
    tagline: "A single high-stakes session, designed and run. For teams that are stuck, misaligned, or about to spend a lot of money on the wrong thing.",
  },
  {
    label: "Design\u2011led build",
    color: "var(--olive)",
    tagline: "Discovery, then a working prototype in your hands. For when the answer needs to be seen and used before anyone commits engineering time.",
  },
]

function EngagementRow({ eng, index }: { eng: typeof engagements[0]; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <ScrollReveal delay={0.1 + index * 0.08}>
      <Link
        to="/services"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="block px-6 sm:px-10 lg:px-16"
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.18)",
          background: hovered ? eng.color : "transparent",
          transition: "background 160ms ease",
          textDecoration: "none",
        }}
      >
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-[1.2fr_1fr_auto] items-center gap-x-10 gap-y-3 py-8 sm:py-10">
          <span
            className="text-balance"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(3.75rem, 11vw, 10.5rem)",
              lineHeight: 0.82,
              color: "#fff",
              textTransform: "uppercase",
            }}
          >
            {eng.label}
          </span>
          <p style={{ fontSize: "1.05rem", lineHeight: 1.45, color: hovered ? "#fff" : "rgba(255,255,255,0.72)", maxWidth: "52ch" }}>
            {eng.tagline}
          </p>
          <motion.span
            aria-hidden="true"
            className="hidden lg:block"
            animate={{ x: hovered ? 0 : -12, opacity: hovered ? 1 : 0.25 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            style={{ fontSize: "3rem", lineHeight: 1, color: "#fff" }}
          >
            →
          </motion.span>
        </div>
      </Link>
    </ScrollReveal>
  )
}

export default function ServicesListSection() {
  return (
    <section data-on-dark className="pt-20 sm:pt-28 pb-16" style={{ background: "var(--ink)" }}>
      <div className="max-w-screen-2xl mx-auto px-6 sm:px-10 lg:px-16">
        <ScrollReveal delay={0.05}>
          <p className="kicker mb-3" style={{ color: "var(--chart)" }}>How I work</p>
          <h2 className="mb-12" style={{ fontSize: "var(--md-sys-typescale-headline-medium-size)", color: "#fff" }}>
            Three ways in
          </h2>
        </ScrollReveal>
      </div>

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.18)" }}>
        {engagements.map((eng, i) => (
          <EngagementRow key={eng.label} eng={eng} index={i} />
        ))}
      </div>

      <ScrollReveal delay={0.4}>
        <p
          className="max-w-screen-2xl mx-auto px-6 sm:px-10 lg:px-16 mt-10"
          style={{ fontSize: "1rem", color: "rgba(255,255,255,0.75)", lineHeight: 1.45 }}
        >
          Engagements are scoped per project. Most start with a call and a rough range within a day.
        </p>
      </ScrollReveal>
    </section>
  )
}
