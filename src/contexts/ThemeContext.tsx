import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type ThemeId = 'default' | 'electric' | 'ember' | 'sunbaked' | 'craft' | 'creek' | 'paper'

export interface ThemeMeta {
  id: ThemeId
  label: string
  sublabel: string
  icon: string
  /** Background color of the swatch chip */
  swatchBg: string
  /** Accent/primary color shown as the dot */
  swatchAccent: string
  /** Text color on swatchBg */
  swatchText: string
}

export const THEMES: ThemeMeta[] = [
  {
    id: 'default',
    label: 'Authority',
    sublabel: 'Default',
    icon: 'shield',
    swatchBg: '#1E3A5F',
    swatchAccent: '#D5E3FF',
    swatchText: '#FFFFFF',
  },
  {
    id: 'electric',
    label: 'Electric',
    sublabel: 'Dark + Lime',
    icon: 'bolt',
    swatchBg: '#0A0A0A',
    swatchAccent: '#AAFB3E',
    swatchText: '#AAFB3E',
  },
  {
    id: 'ember',
    label: 'Ember',
    sublabel: 'Dark + Amber',
    icon: 'local_fire_department',
    swatchBg: '#12100D',
    swatchAccent: '#E8A73F',
    swatchText: '#F0E8DC',
  },
  {
    id: 'sunbaked',
    label: 'Warmth',
    sublabel: 'Cream + Terracotta',
    icon: 'wb_sunny',
    swatchBg: '#F5F0E8',
    swatchAccent: '#C4522A',
    swatchText: '#1C1208',
  },
  {
    id: 'craft',
    label: 'Editorial',
    sublabel: 'White + Olive',
    icon: 'auto_stories',
    swatchBg: '#FAFAFA',
    swatchAccent: '#3C4B1E',
    swatchText: '#0A0A0A',
  },
  {
    id: 'creek',
    label: 'Creek',
    sublabel: 'Dark + Sky Blue',
    icon: 'water',
    swatchBg: '#141413',
    swatchAccent: '#4fc3f7',
    swatchText: '#e3e2c3',
  },
  {
    id: 'paper',
    label: 'Paper',
    sublabel: 'Cream + Red',
    icon: 'description',
    swatchBg: '#f0ebe0',
    swatchAccent: '#e63928',
    swatchText: '#1a1810',
  },
]

interface ThemeContextValue {
  theme: ThemeId
  setTheme: (id: ThemeId) => void
  themeMeta: ThemeMeta
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

const STORAGE_KEY = 'dm-site-theme'

function applyTheme(id: ThemeId) {
  const html = document.documentElement
  if (id === 'default') {
    html.removeAttribute('data-theme')
  } else {
    html.setAttribute('data-theme', id)
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as ThemeId | null
      return stored && THEMES.some(t => t.id === stored) ? stored : 'default'
    } catch {
      return 'default'
    }
  })

  // Apply on mount + whenever theme changes
  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  const setTheme = (id: ThemeId) => {
    setThemeState(id)
    try { localStorage.setItem(STORAGE_KEY, id) } catch {}
  }

  const themeMeta = THEMES.find(t => t.id === theme) ?? THEMES[0]

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themeMeta }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}
