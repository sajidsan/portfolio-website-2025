import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import ScrollReveal from "@/components/ScrollReveal"
import Footer from "@/components/footer"
import { Link } from "react-router-dom"

const credentials = [
  { icon: "work", label: "Google, Senior UX Designer" },
  { icon: "work", label: "Yahoo, UX Researcher" },
  { icon: "work", label: "Therachat, Head of Design" },
  { icon: "school", label: "Academy of Art University, Graduate Instructor" },
  { icon: "music_note", label: "NCCU, Studying Jazz" },
  { icon: "location_on", label: "Durham, North Carolina" },
]

const values = [
  {
    title: "Structure creates freedom",
    body: "Jazz improvisation taught me this. The best riffs come from deeply understanding the rules you're bending. Same with product strategy: deep constraints are where interesting solutions live.",
  },
  {
    title: "See the problem clearly first",
    body: "Most teams jump to solutions before the problem is well-defined. My most valuable role is usually slowing things down just long enough to ask whether we're solving the right thing.",
  },
  {
    title: "Quiet authority, not hustle",
    body: "I don't believe in chasing leads. I believe in publishing clear thinking, having real conversations, and letting good work speak. Reputation compounds slowly and reliably.",
  },
  {
    title: "Watch what people do",
    body: "Ethnographic research at Yahoo in 2012 gave me a habit I've never shaken. People say one thing and do another. The product decisions that hold up are the ones grounded in observed behavior.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section
        className="relative pt-48 pb-20 px-6 sm:px-10 lg:px-16 overflow-hidden"
        style={{ background: "var(--md-sys-color-background)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 80% 30%, color-mix(in srgb, var(--md-sys-color-primary-container) 40%, transparent), transparent)",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-12 items-start">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center sm:items-start"
          >
            <img
              src="/images/photo-me.png"
              alt="Sajid Reshamwala"
              className="w-28 h-28 sm:w-36 sm:h-36 object-cover object-top"
              style={{
                borderRadius: "var(--md-sys-shape-corner-extra-large)",
                boxShadow: "var(--md-sys-elevation-level2)",
              }}
            />
          </motion.div>

          {/* Intro text */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.15 }}
          >
            <p
              className="mb-2 uppercase tracking-widest text-xs font-semibold"
              style={{ color: "var(--md-sys-color-secondary)" }}
            >
              About
            </p>
            <h1
              className="mb-5"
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
              Designer, strategist, sometime jazz student.
            </h1>
            <p
              className="mb-6 max-w-xl"
              style={{
                fontSize: "var(--md-sys-typescale-title-large-size)",
                color: "var(--md-sys-color-on-surface-variant)",
                lineHeight: 1.65,
              }}
            >
              I'm Sajid, based in Durham, North Carolina. I work as an independent
              design and AI strategy advisor, helping organizations figure out what
              to build and why.
            </p>

            {/* Credential chips */}
            <div className="flex flex-wrap gap-2">
              {credentials.map((c) => (
                <span
                  key={c.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
                  style={{
                    background: "var(--md-sys-color-surface-container)",
                    color: "var(--md-sys-color-on-surface-variant)",
                    border: "1px solid var(--md-sys-color-outline-variant)",
                  }}
                >
                  <span
                    className="material-symbols-outlined"
                    style={{
                      fontSize: "14px",
                      fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 14",
                    }}
                  >
                    {c.icon}
                  </span>
                  {c.label}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Story ──────────────────────────────────────────────── */}
      <section
        className="py-20 px-6 sm:px-10 lg:px-16"
        style={{ background: "var(--md-sys-color-surface-container-low)" }}
      >
        <div className="max-w-4xl mx-auto space-y-7">
          <ScrollReveal delay={0.1}>
            <div
              className="w-10 h-1 mb-6 rounded-full"
              style={{ background: "var(--md-sys-color-primary)" }}
            />
          </ScrollReveal>

          {[
            "I spent a decade in product design at Google, Yahoo, Jut, and Therachat. At Google, I helped ship Relay (a generative UI research project turned product) and co-designed a co-creation program for Bard and Gemini that grew into twelve engagements across the company. At Therachat, I led six months of design sprints and guided a successful product pivot. At Yahoo, I started in user research, conducting ethnographic studies before moving into product design.",
            "These days I work as an independent advisor. I help founders, product leaders, and operations teams figure out what to build and why. Not just what's technically possible, but what will actually work for the people using it.",
            "What I bring to this work is an unusual combination: deep product design experience, Google-scale systems thinking, a background in ethnographic research, and a genuine interest in philosophy, humanities, and jazz improvisation.",
            "That last one matters. Jazz taught me that structure creates freedom: the best improvisation comes from deeply understanding the rules you're bending. I think about design and AI strategy the same way. You don't get to the interesting solution by ignoring constraints. You get there by understanding them completely.",
            "I'm not a traditional consultant. I don't run a big agency or take on dozens of clients. I work with a small number of organizations I believe in, and I stay engaged long enough to see things through. If you're working on something that needs that kind of thinking, I'd be glad to have a conversation.",
          ].map((para, i) => (
            <ScrollReveal key={i} delay={0.1 + i * 0.08}>
              <p
                className="font-serif"
                style={{
                  fontSize: "var(--md-sys-typescale-title-medium-size)",
                  lineHeight: 1.8,
                  color: "var(--md-sys-color-on-surface)",
                }}
              >
                {para}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── Values / Principles ────────────────────────────────── */}
      <section
        className="py-20 px-6 sm:px-10 lg:px-16"
        style={{ background: "var(--md-sys-color-surface)" }}
      >
        <div className="max-w-5xl mx-auto">
          <ScrollReveal delay={0.1}>
            <h2
              className="mb-14 font-sans font-semibold"
              style={{
                fontSize: "var(--md-sys-typescale-headline-medium-size)",
                color: "var(--md-sys-color-on-surface)",
              }}
            >
              How I think
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={0.12 + i * 0.08}>
                <div
                  className="p-6"
                  style={{
                    background: "var(--md-sys-color-surface-container-low)",
                    borderRadius: "var(--md-sys-shape-corner-large)",
                    borderLeft: "3px solid var(--md-sys-color-primary)",
                  }}
                >
                  <h3
                    className="mb-2 font-semibold"
                    style={{
                      fontSize: "var(--md-sys-typescale-title-small-size)",
                      color: "var(--md-sys-color-on-surface)",
                      letterSpacing: "var(--md-sys-typescale-title-small-tracking)",
                    }}
                  >
                    {v.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "var(--md-sys-typescale-body-medium-size)",
                      lineHeight: 1.7,
                      color: "var(--md-sys-color-on-surface-variant)",
                    }}
                  >
                    {v.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section
        className="py-16 px-6 sm:px-10 lg:px-16"
        style={{ background: "var(--md-sys-color-surface-container-low)" }}
      >
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3
              className="mb-1 font-sans font-semibold"
              style={{
                fontSize: "var(--md-sys-typescale-title-large-size)",
                color: "var(--md-sys-color-on-surface)",
              }}
            >
              Want to work together?
            </h3>
            <p
              style={{
                fontSize: "var(--md-sys-typescale-body-medium-size)",
                color: "var(--md-sys-color-on-surface-variant)",
              }}
            >
              See how I work or start a conversation on LinkedIn.
            </p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <Button asChild size="lg">
              <Link to="/services">See services</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a
                href="https://www.linkedin.com/in/sajidreshamwala"
                target="_blank"
                rel="noreferrer"
                data-sound-external="linkedin"
              >
                LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
