import ScrollReveal from "@/components/ScrollReveal"

const items = [
  {
    title: "Design first, build second",
    description:
      "Building the wrong internal tool is expensive. The gap is almost never engineering capacity. It's problem definition. That's what this practice is built to close.",
  },
  {
    title: "See the problem clearly first",
    description:
      "Most teams jump to solutions before the problem is well-defined. The most valuable thing I do is often slow things down just long enough to ask whether we're solving the right thing.",
  },
  {
    title: "Workshops that earn their day rate",
    description:
      "Not Post-it theater. Every session produces a clear output: a defined problem, a prioritized set of options, or a decision the team can act on.",
  },
  {
    title: "Design and AI strategy as one discipline",
    description:
      "AI changes what's buildable, not why people need things. The teams that win aren't just moving fast. They're moving with clarity. That's a design problem.",
  },
  {
    title: "Structure creates freedom",
    description:
      "Jazz improvisation taught me this. Deep constraints are where the interesting solutions live. I don't avoid the messy parts of a problem. I work through them.",
  },
]

export default function Approach() {
  return (
    <section className="py-20 sm:py-28 px-6 sm:px-10 lg:px-16 bg-white">
      <div className="max-w-screen-2xl mx-auto">
        <ScrollReveal delay={0.1}>
          <div
            className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6 items-end pb-6"
            style={{ borderBottom: "2px solid var(--ink)" }}
          >
            <div>
              <p className="kicker mb-3">The design approach</p>
              <h2 style={{ fontSize: "var(--md-sys-typescale-headline-medium-size)", color: "var(--ink)" }}>
                How I think about the work
              </h2>
            </div>
            <p className="max-w-md lg:justify-self-end" style={{ fontSize: "1.2rem", lineHeight: 1.4, color: "var(--ink)" }}>
              Not a methodology. Not a framework. Five things that show up in every engagement.
            </p>
          </div>
        </ScrollReveal>

        <ol>
          {items.map((item, i) => (
            <ScrollReveal key={item.title} delay={0.1 + i * 0.06}>
              <li
                className="grid grid-cols-[4.5rem_1fr] sm:grid-cols-[8rem_1.3fr_1fr] gap-x-6 gap-y-2 py-7 sm:py-9"
                style={{ borderBottom: "1px solid var(--md-sys-color-outline-variant)" }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "clamp(3rem, 6vw, 5.5rem)",
                    lineHeight: 0.85,
                    color: "var(--terra)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 style={{ fontSize: "clamp(2.25rem, 4.2vw, 4rem)", lineHeight: 0.85, color: "var(--ink)" }}>
                  {item.title}
                </h3>
                <p
                  className="col-start-2 sm:col-start-3"
                  style={{ fontSize: "1.05rem", lineHeight: 1.45, color: "var(--md-sys-color-on-surface-variant)", maxWidth: "44ch" }}
                >
                  {item.description}
                </p>
              </li>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
