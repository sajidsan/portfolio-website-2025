import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import ScrollReveal from "@/components/ScrollReveal"
import Footer from "@/components/footer"

const projects = [
  {
    title: "InsightUX: Co-creation at Google",
    period: "Google · 2018–2023",
    summary:
      "Built and led the co-creation program that helped Google product teams integrate AI into their product architecture. Grew from a single pilot to twelve engagements across Bard, Gemini, and Search.",
    tags: ["AI Strategy", "Workshop Design", "Program Design"],
    imageUrl: "/images/preview-cocreation-alt-clean.png",
    logoUrl: "/images/logo-google-g.png",
    href: "/coCreation",
    highlight: true,
  },
  {
    title: "Relay: Design to Code",
    period: "Google · 2018–2023",
    summary:
      "Helped transition a generative UI research project into a user-facing product. Led product design from research prototype to shipped feature.",
    tags: ["Product Design", "AI", "Research to Product"],
    imageUrl: "/images/preview-relay-square.png",
    logoUrl: "/images/logo-google-g.png",
    href: "/relay",
  },
  {
    title: "Therachat",
    period: "2016–2018",
    summary:
      "Led six months of design sprints, guided the team through a product pivot, and designed the mobile and web apps from the ground up.",
    tags: ["Product Design", "Design Sprint", "Mobile"],
    imageUrl: "/images/therachat-cover.png",
    fit: "contain",
    logoUrl: "/images/logo-therachat.png",
    href: "/therachat",
  },
  {
    title: "Jut Analytics",
    period: "2014–2015",
    summary:
      "First designer on the team. Launched developer tools and introduced user-centered design practice to an engineering-led organization.",
    tags: ["Design Leadership", "Developer Tools", "UX Research"],
    imageUrl: "/images/preview-jut-square.png",
    logoUrl: "/images/logo-jut-j.png",
    href: "/jut",
  },
  {
    title: "Yahoo Finance",
    period: "2013–2014",
    summary:
      "Designed web and mobile investing tools for Yahoo Finance. Honed user-centered design methods at scale.",
    tags: ["Product Design", "Mobile", "Finance"],
    imageUrl: "/images/preview-yahoo-square.png",
    logoUrl: "/images/logo-yahoo.png",
    href: "https://yahoo.com",
    external: true,
  },
  {
    title: "Yahoo Research",
    period: "2012–2013",
    summary:
      "Led Yahoo media teams through ethnographic research, initial concept prototyping, and rapid usability evaluations.",
    tags: ["User Research", "Ethnography", "Prototyping"],
    imageUrl: "/images/preview-bg-yahoo-research.png",
    logoUrl: "/images/logo-yahoo.png",
    href: "/yahooResearch",
  },
]

export default function WorkPage() {
  return (
    <>
      {/* ── Page header ───────────────────────────────────────── */}
      <section
        className="relative pt-36 sm:pt-44 pb-12"
        style={{ borderBottom: "1px solid var(--grid)" }}
      >
        <div className="relative z-10 max-w-screen-xl mx-auto px-6 sm:px-10 md:px-14 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p
              className="mono-label mb-4"
              style={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              Past work
            </p>
            <h1
              className="mb-5"
              style={{
                fontSize: "var(--md-sys-typescale-headline-large-size)",
                lineHeight: 0.85,
                color: "var(--md-sys-color-on-surface)",
                fontFamily: "var(--md-sys-typescale-display-font)",
                fontWeight: "var(--md-sys-typescale-display-weight)",
                fontStyle: "var(--md-sys-typescale-display-style)",
                letterSpacing: "var(--md-sys-typescale-display-tracking)",
              }}
            >
              A decade of design work.
            </h1>
            <p
              className="max-w-xl"
              style={{
                fontSize: "var(--md-sys-typescale-title-large-size)",
                color: "var(--md-sys-color-on-surface-variant)",
                lineHeight: 1.6,
              }}
            >
              Google. Startups. Research labs. Each project left behind something
              that outlasted the original brief.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Project list ──────────────────────────────────────── */}
      <section
        className="pb-20"
        style={{ background: "var(--md-sys-color-background)" }}
      >
        {projects.map((project, i) => (
          <ScrollReveal key={project.title} delay={0.05 + i * 0.06}>
            <article style={{ borderBottom: "1px solid var(--grid)" }}>
              <div className="max-w-screen-xl mx-auto px-6 sm:px-10 md:px-14 lg:px-20 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                {/* Image: one frame for every project — square corners, 16:10 */}
                <div className="md:order-2">
                  <div
                    className="relative w-full overflow-hidden bg-white"
                    style={{ aspectRatio: "16/10", border: "1px solid var(--grid)" }}
                  >
                    <img
                      src={project.imageUrl}
                      alt={`${project.title} preview`}
                      loading={i > 1 ? "lazy" : undefined}
                      className={`absolute inset-0 w-full h-full ${
                        project.fit === "contain" ? "object-contain p-4 sm:p-6" : "object-cover"
                      }`}
                    />
                  </div>
                </div>

                {/* Text */}
                <div className="md:order-1">
                  {project.logoUrl && (
                    <img src={project.logoUrl} alt="" className="h-8 w-auto mb-5 object-contain object-left" />
                  )}
                  <h2
                    className="mb-3"
                    style={{ fontSize: "var(--md-sys-typescale-headline-small-size)", color: "var(--ink)" }}
                  >
                    {project.title}
                  </h2>
                  <p className="mono-label mb-5" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
                    {project.period}
                  </p>
                  <p
                    className="mb-5 max-w-xl"
                    style={{ fontSize: "1.05rem", lineHeight: 1.5, color: "var(--md-sys-color-on-surface-variant)" }}
                  >
                    {project.summary}
                  </p>
                  <p className="mono-label mb-7" style={{ color: "var(--ink)" }}>
                    {project.tags.join("  /  ")}
                  </p>
                  {!project.external ? (
                    <Button asChild variant="outline">
                      <Link to={project.href}>View case study</Link>
                    </Button>
                  ) : (
                    <Button asChild variant="outline">
                      <a href={project.href} target="_blank" rel="noreferrer">
                        View site <span aria-hidden="true">↗</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </section>

      <Footer />
    </>
  )
}
