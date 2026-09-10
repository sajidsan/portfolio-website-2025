import { useState } from "react"
import Footer from "@/components/footer"

interface InspoItem {
  src: string
  title: string
  notes: string
  tags: string[]
  url?: string
}

const items: InspoItem[] = [
  {
    src: "/inspo/vercel-ship.png",
    title: "Vercel Ship 26",
    notes:
      "Full-bleed city list at massive monospaced scale. 1px dividers. Pure black + white. Row hover reveals background wash. Brutalist restraint — the type IS the layout.",
    tags: ["layout", "typography", "dark", "hover"],
    url: "https://vercel.com/ship",
  },
  {
    src: "/inspo/seong-ryul.png",
    title: "Seong Ryul — Header",
    notes:
      "Giant bold sans-serif name at ~80vw. Huge display type as hero identity. Syne-like weight. Image below, dotted divider. Minimal nav with local time.",
    tags: ["typography", "hero", "identity"],
  },
  {
    src: "/inspo/gush-paint.png",
    title: "Gush — Air Purifying Paint",
    notes:
      "Hot magenta label on textured cream packaging. Grid-based label layout with dot-matrix icons. Bold mixed-case wordmark. Product info in structured cells. Strong color blocking.",
    tags: ["packaging", "color", "grid", "typography"],
  },
]

function InspoCard({ item }: { item: InspoItem }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      style={{
        background: "var(--md-sys-color-surface)",
        border: "1px solid var(--md-sys-color-outline-variant)",
        borderRadius: "var(--md-sys-shape-corner-medium)",
        overflow: "hidden",
      }}
    >
      <div
        style={{ cursor: "pointer", position: "relative" }}
        onClick={() => setExpanded(!expanded)}
      >
        <img
          src={item.src}
          alt={item.title}
          style={{
            width: "100%",
            display: "block",
            aspectRatio: expanded ? "auto" : "16/10",
            objectFit: expanded ? "contain" : "cover",
            background: "var(--md-sys-color-surface-container)",
          }}
          onError={(e) => {
            const el = e.currentTarget as HTMLImageElement
            el.style.display = "none"
            const placeholder = el.nextElementSibling as HTMLElement
            if (placeholder) placeholder.style.display = "flex"
          }}
        />
        <div
          style={{
            display: "none",
            alignItems: "center",
            justifyContent: "center",
            aspectRatio: "16/10",
            background: "var(--md-sys-color-surface-container)",
            color: "var(--md-sys-color-on-surface-variant)",
            fontSize: "14px",
            padding: "2rem",
            textAlign: "center",
          }}
        >
          <div>
            <span className="material-symbols-outlined" style={{ fontSize: "32px", display: "block", marginBottom: "8px" }}>
              add_photo_alternate
            </span>
            Drop image at<br />
            <code style={{ fontSize: "12px" }}>public{item.src}</code>
          </div>
        </div>
      </div>

      <div style={{ padding: "12px 14px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "8px" }}>
          <h3
            style={{
              fontSize: "var(--md-sys-typescale-title-medium-size)",
              fontWeight: 600,
              color: "var(--md-sys-color-on-surface)",
              margin: 0,
            }}
          >
            {item.url ? (
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                style={{ color: "inherit", textDecoration: "none", borderBottom: "1px solid var(--md-sys-color-outline-variant)" }}
              >
                {item.title}
              </a>
            ) : (
              item.title
            )}
          </h3>
        </div>

        <p
          style={{
            marginTop: "6px",
            fontSize: "var(--md-sys-typescale-body-small-size, 12px)",
            lineHeight: 1.6,
            color: "var(--md-sys-color-on-surface-variant)",
          }}
        >
          {item.notes}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "8px" }}>
          {item.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "11px",
                fontWeight: 500,
                padding: "2px 8px",
                borderRadius: "var(--md-sys-shape-corner-full)",
                background: "var(--md-sys-color-surface-container)",
                color: "var(--md-sys-color-on-surface-variant)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function InspoPage() {
  return (
    <>
      <section
        className="pt-48 pb-20 px-6"
        style={{ background: "var(--md-sys-color-background)" }}
      >
        <div className="max-w-6xl mx-auto">
          <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "8px" }}>
            <h1
              style={{
                fontSize: "var(--md-sys-typescale-headline-large-size)",
                fontWeight: 600,
                color: "var(--md-sys-color-on-surface)",
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              Inspo
            </h1>
            <span
              style={{
                fontSize: "11px",
                fontWeight: 600,
                padding: "2px 8px",
                borderRadius: "var(--md-sys-shape-corner-full)",
                background: "var(--md-sys-color-tertiary-container)",
                color: "var(--md-sys-color-on-tertiary-container)",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              Dev only
            </span>
          </div>
          <p
            style={{
              fontSize: "var(--md-sys-typescale-body-large-size)",
              color: "var(--md-sys-color-on-surface-variant)",
              marginBottom: "2rem",
              maxWidth: "50ch",
            }}
          >
            Design references and visual inspiration. Drop images in{" "}
            <code
              style={{
                fontSize: "13px",
                padding: "2px 6px",
                borderRadius: "4px",
                background: "var(--md-sys-color-surface-container)",
              }}
            >
              public/inspo/
            </code>{" "}
            and add entries to the items array.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "16px",
            }}
          >
            {items.map((item) => (
              <InspoCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
