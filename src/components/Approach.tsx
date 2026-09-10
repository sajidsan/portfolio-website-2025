import ScrollReveal from "@/components/ScrollReveal"

const items = [
  {
    icon: "construction",
    title: "Research first, build second",
    description:
      "Building the wrong internal tool is expensive. The gap is almost never engineering capacity. It's problem definition. That's what this practice is built to close.",
  },
  {
    icon: "visibility",
    title: "See the problem clearly first",
    description:
      "Most teams jump to solutions before the problem is well-defined. The most valuable thing I do is often slow things down just long enough to ask whether we're solving the right thing.",
  },
  {
    icon: "groups",
    title: "Workshops that earn their day rate",
    description:
      "Not Post-it theater. Every session produces a clear output: a defined problem, a prioritized set of options, or a decision the team can act on.",
  },
  {
    icon: "psychology",
    title: "Design and AI strategy as one discipline",
    description:
      "AI changes what's buildable, not why people need things. The teams that win aren't just moving fast. They're moving with clarity. That's a design problem.",
  },
  {
    icon: "music_note",
    title: "Structure creates freedom",
    description:
      "Jazz improvisation taught me this. Deep constraints are where the interesting solutions live. I don't avoid the messy parts of a problem. I work through them.",
  },
]

export default function Approach() {
  return (
    <section
      className="py-24 px-6 sm:px-10 lg:px-16"
      style={{ background: "var(--md-sys-color-surface)" }}
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal delay={0.1}>
          <p
            className="mb-2 uppercase tracking-widest text-xs font-semibold"
            style={{ color: "var(--md-sys-color-secondary)" }}
          >
            The approach
          </p>
          <h2
            className="mb-4 font-sans font-semibold"
            style={{
              fontSize: "var(--md-sys-typescale-headline-medium-size)",
              lineHeight: "var(--md-sys-typescale-headline-medium-line-height)",
              color: "var(--md-sys-color-on-surface)",
            }}
          >
            How I think about the work
          </h2>
          <p
            className="mb-16 max-w-xl"
            style={{
              color: "var(--md-sys-color-on-surface-variant)",
              fontSize: "var(--md-sys-typescale-body-large-size)",
              lineHeight: 1.7,
            }}
          >
            Not a methodology. Not a framework. Five things that show up in every engagement.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
          {items.map((item, i) => (
            <ScrollReveal key={item.title} delay={0.1 + i * 0.07}>
              <div className="flex items-start gap-4">
                <div
                  className="shrink-0 flex items-center justify-center w-10 h-10 rounded-xl"
                  style={{
                    background: "var(--md-sys-color-primary-container)",
                  }}
                >
                  <span
                    className="material-symbols-outlined"
                    style={{
                      fontSize: "20px",
                      color: "var(--md-sys-color-on-primary-container)",
                      fontVariationSettings: "'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 20",
                    }}
                  >
                    {item.icon}
                  </span>
                </div>
                <div>
                  <h3
                    className="mb-1.5 font-semibold"
                    style={{
                      fontSize: "var(--md-sys-typescale-title-small-size)",
                      color: "var(--md-sys-color-on-surface)",
                      letterSpacing: "var(--md-sys-typescale-title-small-tracking)",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "var(--md-sys-typescale-body-medium-size)",
                      lineHeight: 1.7,
                      color: "var(--md-sys-color-on-surface-variant)",
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
