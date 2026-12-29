import { Link } from "react-router-dom"
import { CatFace } from "@/components/Mellow"

const links = [
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Writing", to: "/writing" },
  { label: "About", to: "/about" },
]

export default function Footer() {
  return (
    <footer
      data-on-dark
      style={{
        background: "var(--md-sys-color-inverse-surface)",
        color: "var(--md-sys-color-inverse-on-surface)",
      }}
    >
      <div className="max-w-screen-2xl mx-auto px-6 sm:px-10 lg:px-16 py-16">
        <div className="cat-wink flex items-end gap-4 sm:gap-6 mb-5 sm:mb-6">
        <p
          className="uppercase"
          style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(3.5rem, 14vw, 13rem)", lineHeight: 0.82, color: "#fff" }}
        >
          Double <span style={{ color: "var(--fuchsia)" }}>Mellow</span>
        </p>
        <CatFace className="shrink-0 w-[56px] h-[56px] sm:w-[120px] sm:h-[120px] mb-1 sm:mb-3" />
        </div>
        {/* Tagline: the line the blackout poem leaves behind, carried into the sign-off */}
        <p
          className="mb-12 font-semibold"
          style={{ fontSize: "clamp(1.4rem, 2.6vw, 2.4rem)", lineHeight: 1.15, color: "#fff" }}
        >
          Build something <span style={{ whiteSpace: "nowrap" }}>people will use.</span>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-[2fr_1fr] gap-12 mb-12">
          {/* Brand */}
          <div>
            <p
              className="mb-1 font-semibold tracking-wide uppercase text-sm"
              style={{ color: "var(--md-sys-color-inverse-on-surface)", letterSpacing: "0.08em" }}
            >
              Double Mellow / Sajid Reshamwala, Durham NC
            </p>
            <p
              className="mb-5 text-base leading-snug max-w-sm"
              style={{ color: "color-mix(in srgb, var(--md-sys-color-inverse-on-surface) 60%, transparent)" }}
            >
              Collaborative design, workshops, and working builds for AI products, shaped by the people who'll use them.
            </p>
            <a
              href="https://www.linkedin.com/in/sajidreshamwala"
              target="_blank"
              rel="noreferrer"
              data-sound-external="linkedin"
              className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: "var(--md-sys-color-inverse-primary)" }}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontSize: "16px", fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 16" }}
              >
                open_in_new
              </span>
              LinkedIn
            </a>
          </div>

          {/* Nav */}
          <nav className="flex flex-col gap-3">
            <p
              className="mb-1 text-xs font-semibold uppercase tracking-wider"
              style={{ color: "color-mix(in srgb, var(--md-sys-color-inverse-on-surface) 50%, transparent)" }}
            >
              Navigate
            </p>
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm transition-opacity hover:opacity-70"
                style={{ color: "var(--md-sys-color-inverse-on-surface)", textDecoration: "none" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
          style={{
            borderTop: "1px solid color-mix(in srgb, var(--md-sys-color-inverse-on-surface) 15%, transparent)",
            color: "color-mix(in srgb, var(--md-sys-color-inverse-on-surface) 45%, transparent)",
          }}
        >
          <span>© {new Date().getFullYear()} Double Mellow / Sajid Reshamwala. All rights reserved.</span>
          <span>Durham, North Carolina</span>
        </div>
      </div>
    </footer>
  )
}
