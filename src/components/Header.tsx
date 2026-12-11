import { Link, useLocation } from "react-router-dom"
import { useEffect, useState } from "react"
import { CatFace } from "@/components/Mellow"

const navLinks = [
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Writing", to: "/writing" },
  { label: "About", to: "/about" },
  ...(import.meta.env.DEV ? [{ label: "Inspo", to: "/inspo" }] : []),
]

const LINKEDIN = "https://www.linkedin.com/in/sajidreshamwala"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const isActive = (to: string) => location.pathname === to

  // Mellow only shows at the top of the page; he ducks out once you scroll
  const [atTop, setAtTop] = useState(true)
  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Escape closes the mobile menu
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [isOpen])

  return (
    <header
      className="fixed top-0 w-full z-50 bg-white px-6 sm:px-10 lg:px-16"
      style={{ borderBottom: "1px solid var(--grid)" }}
    >
      {/* Cells sit on the same 4-column grid as the hero below:
          wordmark = col 1, nav = cols 2–3, action = col 4. */}
      <div className="grid-frame flex lg:grid lg:grid-cols-4 items-stretch h-16 w-full max-w-screen-2xl mx-auto">

        {/* Wordmark */}
        <Link
          to="/"
          className="cat-wink flex items-center gap-2.5 shrink-0 pl-4 sm:pl-5 pr-6 leading-none lg:border-r"
          style={{ textDecoration: "none", borderColor: "var(--grid)" }}
          onClick={() => setIsOpen(false)}
        >
          <span
            className="uppercase"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "1.65rem",
              letterSpacing: "0.005em",
              color: "var(--ink)",
            }}
          >
            Double <span style={{ color: "var(--fuchsia)" }}>Mellow</span>
          </span>
          <span className="header-cat shrink-0" data-hidden={!atTop || undefined}>
            <CatFace size={28} weight={1.45} className="-rotate-[12deg]" />
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden sm:flex items-center gap-7 lg:col-span-2 lg:justify-center lg:border-r"
          style={{ borderColor: "var(--grid)" }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={isActive(link.to) ? "page" : undefined}
              className="relative py-1 text-[17px] font-medium transition-colors duration-150 hover:text-[var(--fuchsia)]"
              style={{
                color: isActive(link.to) ? "var(--fuchsia)" : "var(--ink)",
                textDecoration: "none",
                boxShadow: isActive(link.to) ? "inset 0 -2px 0 var(--fuchsia)" : "none",
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side — LinkedIn */}
        <div className="hidden sm:flex items-center justify-end gap-4 ml-auto lg:ml-0 pr-3">
          <span className="mono-label hidden xl:inline" style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
            Durham, NC
          </span>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            data-sound-external="linkedin"
            className="btn-label-trim inline-flex items-center h-10 px-4 text-[15px] font-semibold bg-[var(--ink)] text-white hover:bg-[var(--fuchsia)] transition-colors duration-150"
            style={{ textDecoration: "none" }}
          >
            LinkedIn <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        {/* Mobile hamburger */}
        <div className="sm:hidden ml-auto flex items-center pr-2">
          <button
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            className="flex items-center justify-center w-11 h-11"
            onClick={() => setIsOpen((prev) => !prev)}
            style={{ color: "var(--ink)" }}
          >
            <span className="material-symbols-outlined" aria-hidden="true" style={{ fontSize: "26px" }}>
              {isOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="sm:hidden flex flex-col bg-white -mx-6"
          style={{ borderTop: "1px solid var(--md-sys-color-outline-variant)" }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={isActive(link.to) ? "page" : undefined}
              className="px-6 py-4"
              style={{
                fontWeight: 600,
                fontSize: "1.35rem",
                letterSpacing: "-0.01em",
                lineHeight: 1.1,
                color: isActive(link.to) ? "var(--fuchsia)" : "var(--ink)",
                borderBottom: "1px solid var(--md-sys-color-outline-variant)",
                textDecoration: "none",
              }}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            data-sound-external="linkedin"
            className="px-6 py-4 font-semibold bg-[var(--ink)] text-white"
            style={{ textDecoration: "none" }}
            onClick={() => setIsOpen(false)}
          >
            LinkedIn <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>
      )}
    </header>
  )
}
