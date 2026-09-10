import { useState, useRef, useEffect } from 'react'
import { useTheme, THEMES, type ThemeId } from '@/contexts/ThemeContext'

/** Compact inline switcher for the header */
export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  const active = THEMES.find(t => t.id === theme) ?? THEMES[0]

  return (
    <div ref={ref} className="relative flex items-center">
      {/* Trigger — shows active theme swatch + chevron */}
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all"
        style={{
          background: 'var(--md-sys-color-surface-container)',
          color: 'var(--md-sys-color-on-surface-variant)',
          border: '1px solid var(--md-sys-color-outline-variant)',
          fontFamily: 'var(--md-sys-typescale-label-medium-font)',
          letterSpacing: 'var(--md-sys-typescale-label-medium-tracking)',
        }}
        aria-label="Switch theme"
        aria-expanded={open}
      >
        {/* Active swatch dot */}
        <span
          className="w-3 h-3 rounded-full shrink-0 border"
          style={{
            background: active.swatchAccent,
            borderColor: active.swatchBg === '#FAFAFA' || active.swatchBg === '#F5F0E8'
              ? 'var(--md-sys-color-outline-variant)'
              : 'transparent',
          }}
        />
        <span className="hidden sm:inline" style={{ color: 'var(--md-sys-color-on-surface)' }}>
          {active.label}
        </span>
        <span
          className="material-symbols-outlined"
          style={{
            fontSize: '14px',
            color: 'var(--md-sys-color-on-surface-variant)',
            fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 14",
            transition: 'transform 200ms',
            transform: open ? 'rotate(180deg)' : 'none',
          }}
        >
          expand_more
        </span>
      </button>

      {/* Dropdown panel */}
      {open && (
        <div
          className="absolute top-full right-0 mt-2 z-[100] min-w-[220px]"
          style={{
            background: 'var(--md-sys-color-surface-container-low)',
            borderRadius: 'var(--md-sys-shape-corner-large)',
            border: '1px solid var(--md-sys-color-outline-variant)',
            boxShadow: 'var(--md-sys-elevation-level3)',
            overflow: 'hidden',
          }}
        >
          {/* Header label */}
          <div
            className="px-4 pt-3 pb-2 text-xs font-semibold uppercase tracking-widest"
            style={{
              color: 'var(--md-sys-color-on-surface-variant)',
              borderBottom: '1px solid var(--md-sys-color-outline-variant)',
              fontFamily: 'var(--md-sys-typescale-label-small-font)',
              letterSpacing: '0.1em',
            }}
          >
            Visual style
          </div>

          {/* Theme options */}
          <div className="py-1">
            {THEMES.map(t => (
              <ThemeOption
                key={t.id}
                themeMeta={t}
                isActive={theme === t.id}
                onSelect={(id) => { setTheme(id); setOpen(false) }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function ThemeOption({
  themeMeta,
  isActive,
  onSelect,
}: {
  themeMeta: typeof THEMES[0]
  isActive: boolean
  onSelect: (id: ThemeId) => void
}) {
  return (
    <button
      onClick={() => onSelect(themeMeta.id)}
      className="w-full flex items-center gap-3 px-4 py-2.5 transition-colors text-left"
      style={{
        background: isActive ? 'var(--md-sys-color-secondary-container)' : 'transparent',
        cursor: 'pointer',
      }}
      onMouseEnter={e => {
        if (!isActive)
          (e.currentTarget as HTMLElement).style.background = 'var(--md-sys-color-surface-container)'
      }}
      onMouseLeave={e => {
        if (!isActive)
          (e.currentTarget as HTMLElement).style.background = 'transparent'
      }}
    >
      {/* Mini swatch card */}
      <span
        className="shrink-0 w-9 h-7 flex items-center justify-center rounded-md border"
        style={{
          background: themeMeta.swatchBg,
          borderColor: 'var(--md-sys-color-outline-variant)',
        }}
      >
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{ background: themeMeta.swatchAccent }}
        />
      </span>

      {/* Labels */}
      <span className="flex-1 flex flex-col leading-tight">
        <span
          className="text-sm font-medium"
          style={{
            color: isActive
              ? 'var(--md-sys-color-on-secondary-container)'
              : 'var(--md-sys-color-on-surface)',
            fontFamily: 'var(--md-sys-typescale-label-large-font)',
          }}
        >
          {themeMeta.label}
        </span>
        <span
          className="text-xs"
          style={{
            color: isActive
              ? 'var(--md-sys-color-on-secondary-container)'
              : 'var(--md-sys-color-on-surface-variant)',
            opacity: 0.8,
          }}
        >
          {themeMeta.sublabel}
        </span>
      </span>

      {/* Active check */}
      {isActive && (
        <span
          className="material-symbols-outlined shrink-0"
          style={{
            fontSize: '16px',
            color: 'var(--md-sys-color-primary)',
            fontVariationSettings: "'FILL' 1, 'wght' 600, 'GRAD' 0, 'opsz' 16",
          }}
        >
          check_circle
        </span>
      )}
    </button>
  )
}

/** Full horizontal switcher for banner use (larger screens / dedicated area) */
export function ThemeSwitcherBanner() {
  const { theme, setTheme } = useTheme()

  return (
    <div
      className="w-full flex items-center justify-center gap-2 py-2 px-4"
      style={{
        background: 'var(--md-sys-color-surface-container)',
        borderBottom: '1px solid var(--md-sys-color-outline-variant)',
      }}
    >
      <span
        className="text-xs font-semibold uppercase tracking-widest mr-2"
        style={{
          color: 'var(--md-sys-color-on-surface-variant)',
          letterSpacing: '0.1em',
        }}
      >
        Style
      </span>
      {THEMES.map(t => {
        const isActive = theme === t.id
        return (
          <button
            key={t.id}
            onClick={() => setTheme(t.id)}
            title={`${t.label} — ${t.sublabel}`}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all"
            style={{
              background: isActive
                ? 'var(--md-sys-color-primary)'
                : 'var(--md-sys-color-surface)',
              color: isActive
                ? 'var(--md-sys-color-on-primary)'
                : 'var(--md-sys-color-on-surface-variant)',
              border: `1px solid ${isActive ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-outline-variant)'}`,
              boxShadow: isActive ? 'var(--md-sys-elevation-level1)' : 'none',
              transform: isActive ? 'scale(1.05)' : 'scale(1)',
              transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
              fontFamily: 'var(--md-sys-typescale-label-large-font)',
            }}
          >
            {/* Swatch dot */}
            <span
              className="w-2.5 h-2.5 rounded-full border shrink-0"
              style={{
                background: t.swatchAccent,
                borderColor: isActive ? 'transparent' : 'var(--md-sys-color-outline-variant)',
              }}
            />
            <span className="hidden sm:inline">{t.label}</span>
            <span className="inline sm:hidden">{t.label.charAt(0)}</span>
          </button>
        )
      })}
    </div>
  )
}
