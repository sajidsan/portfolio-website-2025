import ScrollReveal from "@/components/ScrollReveal"

const items = [
  {
    title: "Build a shared understanding of the problem",
    description:
      "Most teams jump to solutions before they agree on what the problem is. I slow things down just long enough to get everyone looking at the same problem, in the same words.",
  },
  {
    title: "Design first, build second",
    description:
      "Building the wrong tool is expensive, and teams usually have the engineering capacity. Designing first shows what's worth building before the expensive part starts.",
  },
  {
    title: "Shape it with the people it's for",
    description:
      "Sometimes they're in the room, sometimes we reach them through research and testing. Either way, a working version gets to them early, while changing course is still cheap.",
  },
  {
    title: "Design and strategy act as one discipline",
    description:
      "Technology changes what's buildable. Why people need things stays the same. The teams that win move fast and know where they're going. That's a design problem.",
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
              Four things that show up in every engagement.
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
                    color: "var(--fuchsia)",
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
