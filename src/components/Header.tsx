import { Link, useLocation } from "react-router-dom"
import { useState } from "react"
import { ThemeSwitcher } from "@/components/ThemeSwitcher"

const navLinks = [
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Writing", to: "/writing" },
  { label: "About", to: "/about" },
  ...(import.meta.env.DEV ? [{ label: "Inspo", to: "/inspo" }] : []),
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const isActive = (to: string) => location.pathname === to

  return (
    <header
      className="fixed top-0 w-full z-50 overflow-visible"
      style={{
        background: "color-mix(in srgb, var(--md-sys-color-surface) 88%, transparent)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: "1px solid var(--md-sys-color-outline-variant)",
      }}
    >
      <div className="relative flex items-center h-14 px-6 sm:px-10 lg:px-16 w-full max-w-screen-2xl mx-auto">

        {/* Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2 shrink-0 mr-6"
          style={{ textDecoration: "none" }}
          onClick={() => setIsOpen(false)}
        >
          <span
            className="text-sm font-semibold tracking-wide uppercase"
            style={{
              color: "var(--md-sys-color-primary)",
              letterSpacing: "0.08em",
              fontFamily: "var(--md-sys-typescale-label-large-font)",
            }}
          >
            Double Mellow
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden sm:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150"
              style={{
                color: isActive(link.to)
                  ? "var(--md-sys-color-primary)"
                  : "var(--md-sys-color-on-surface-variant)",
                background: isActive(link.to)
                  ? "var(--md-sys-color-secondary-container)"
                  : "transparent",
                fontFamily: "var(--md-sys-typescale-label-large-font)",
                letterSpacing: "var(--md-sys-typescale-label-large-tracking)",
              }}
              onMouseEnter={(e) => {
                if (!isActive(link.to))
                  (e.currentTarget as HTMLElement).style.background =
                    "var(--md-sys-color-surface-container)"
              }}
              onMouseLeave={(e) => {
                if (!isActive(link.to))
                  (e.currentTarget as HTMLElement).style.background = "transparent"
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side — theme switcher + LinkedIn */}
        <div className="hidden sm:flex items-center gap-3 ml-auto">
          <ThemeSwitcher />

          <a
            href="https://www.linkedin.com/in/sajidreshamwala"
            target="_blank"
            rel="noreferrer"
            data-sound-external="linkedin"
            className="px-4 py-1.5 rounded-full text-sm font-medium border transition-colors duration-150"
            style={{
              color: "var(--md-sys-color-primary)",
              borderColor: "var(--md-sys-color-outline)",
              fontFamily: "var(--md-sys-typescale-label-large-font)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = "var(--md-sys-color-primary-container)"
              el.style.borderColor = "var(--md-sys-color-primary)"
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = "transparent"
              el.style.borderColor = "var(--md-sys-color-outline)"
            }}
          >
            LinkedIn
          </a>
        </div>

        {/* Mobile — theme switcher + hamburger */}
        <div className="sm:hidden ml-auto flex items-center gap-2">
          <ThemeSwitcher />
          <button
            aria-label="Toggle navigation"
            className="flex items-center justify-center w-9 h-9 rounded-full transition-colors"
            onClick={() => setIsOpen((prev) => !prev)}
            style={{ color: "var(--md-sys-color-on-surface)" }}
          >
            <span
              className="material-symbols-outlined"
              style={{
                fontSize: "22px",
                fontVariationSettings: "'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 22",
              }}
            >
              {isOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div
          className="sm:hidden mx-3 mb-3 overflow-hidden"
          style={{
            background: "var(--md-sys-color-surface-container-low)",
            boxShadow: "var(--md-sys-elevation-level2)",
            borderRadius: "var(--md-sys-shape-corner-large)",
          }}
        >
          <nav className="flex flex-col py-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex items-center gap-3 px-6 py-3 text-sm font-medium"
                style={{
                  color: isActive(link.to)
                    ? "var(--md-sys-color-primary)"
                    : "var(--md-sys-color-on-surface)",
                  background: isActive(link.to)
                    ? "var(--md-sys-color-secondary-container)"
                    : "transparent",
                  fontFamily: "var(--md-sys-typescale-label-large-font)",
                }}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div
              className="mx-4 my-1"
              style={{ height: "1px", background: "var(--md-sys-color-outline-variant)" }}
            />
            <a
              href="https://www.linkedin.com/in/sajidreshamwala"
              target="_blank"
              rel="noreferrer"
              data-sound-external="linkedin"
              className="flex items-center gap-3 px-6 py-3 text-sm font-medium"
              style={{
                color: "var(--md-sys-color-on-surface-variant)",
                fontFamily: "var(--md-sys-typescale-label-large-font)",
              }}
              onClick={() => setIsOpen(false)}
            >
              LinkedIn
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
