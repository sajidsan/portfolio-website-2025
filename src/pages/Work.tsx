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
    imageUrl: "/images/preview-cocreation-alt.png",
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
    imageUrl: "/images/preview-relay.png",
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
    logoUrl: "/images/logo-therachat.png",
    href: "/therachat",
  },
  {
    title: "Jut Analytics",
    period: "2014–2015",
    summary:
      "First designer on the team. Launched developer tools and introduced user-centered design practice to an engineering-led organization.",
    tags: ["Design Leadership", "Developer Tools", "UX Research"],
    imageUrl: "/images/preview-jut.png",
    logoUrl: "/images/logo-jut-j.png",
    href: "/jut",
  },
  {
    title: "Yahoo Finance",
    period: "2013–2014",
    summary:
      "Designed web and mobile investing tools for Yahoo Finance. Honed user-centered design methods at scale.",
    tags: ["Product Design", "Mobile", "Finance"],
    imageUrl: "/images/preview-yahoo.png",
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
    logoUrl: "/images/logo-yahoo-white.png",
    href: "/yahooResearch",
    dark: true,
  },
]

export default function WorkPage() {
  return (
    <>
      {/* ── Page header ───────────────────────────────────────── */}
      <section
        className="relative pt-48 pb-16 px-6 sm:px-10 lg:px-16 overflow-hidden"
        style={{ background: "var(--md-sys-color-background)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 70% 40%, color-mix(in srgb, var(--md-sys-color-tertiary-container) 30%, transparent), transparent)",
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
              Past Work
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
            <article
              className="border-b"
              style={{ borderColor: "var(--md-sys-color-outline-variant)" }}
            >
              <div
                className={`max-w-screen-xl mx-auto px-6 sm:px-10 md:px-14 lg:px-20 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center ${project.dark ? "bg-neutral-900" : ""}`}
              >
                {/* Text */}
                <div>
                  {project.logoUrl && (
                    <img
                      src={project.logoUrl}
                      alt=""
                      className={`h-8 w-auto mb-4 object-contain object-left ${project.dark ? "brightness-0 invert" : "opacity-70"}`}
                    />
                  )}
                  <h2
                    className="mb-1 font-sans font-semibold"
                    style={{
                      fontSize: "var(--md-sys-typescale-headline-small-size)",
                      color: project.dark
                        ? "var(--md-sys-color-inverse-on-surface)"
                        : "var(--md-sys-color-on-surface)",
                    }}
                  >
                    {project.title}
                  </h2>
                  <p
                    className="mb-4 text-sm"
                    style={{
                      color: project.dark
                        ? "rgba(255,255,255,0.5)"
                        : "var(--md-sys-color-on-surface-variant)",
                    }}
                  >
                    {project.period}
                  </p>
                  <p
                    className="mb-6 font-serif"
                    style={{
                      fontSize: "var(--md-sys-typescale-title-medium-size)",
                      lineHeight: 1.65,
                      color: project.dark
                        ? "rgba(255,255,255,0.75)"
                        : "var(--md-sys-color-on-surface-variant)",
                    }}
                  >
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          background: project.dark
                            ? "rgba(255,255,255,0.1)"
                            : "var(--md-sys-color-surface-container)",
                          color: project.dark
                            ? "rgba(255,255,255,0.7)"
                            : "var(--md-sys-color-on-surface-variant)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {!project.external ? (
                    <Button
                      asChild
                      variant="outline"
                      className={project.dark ? "border-white/40 text-white/90 hover:bg-white/10 hover:text-white" : ""}
                    >
                      <Link to={project.href}>View case study</Link>
                    </Button>
                  ) : (
                    <Button asChild variant="outline">
                      <a href={project.href} target="_blank" rel="noreferrer">View site</a>
                    </Button>
                  )}
                </div>

                {/* Image */}
                <div className="hidden md:block">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full rounded-2xl object-cover"
                    style={{
                      aspectRatio: "16/10",
                      boxShadow: "var(--md-sys-elevation-level2)",
                    }}
                  />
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
