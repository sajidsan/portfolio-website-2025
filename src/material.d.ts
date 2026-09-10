// Material Design 3 Web Components — JSX type declarations for React 19

import type * as React from 'react'

type MDProps = React.HTMLAttributes<HTMLElement> & {
  disabled?: boolean
  href?: string
  target?: string
  rel?: string
  trailing?: boolean
  selected?: boolean
  value?: string
  label?: string
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'md-filled-button': MDProps
      'md-outlined-button': MDProps & { style?: React.CSSProperties }
      'md-text-button': MDProps
      'md-filled-tonal-button': MDProps
      'md-elevated-button': MDProps
      'md-filled-card': MDProps
      'md-outlined-card': MDProps
      'md-elevated-card': MDProps
      'md-chip-set': MDProps
      'md-assist-chip': MDProps & { label?: string }
      'md-filter-chip': MDProps & { label?: string }
      'md-input-chip': MDProps & { label?: string }
      'md-suggestion-chip': MDProps & { label?: string }
      'md-divider': MDProps & { inset?: boolean }
      'md-icon': MDProps & { filled?: boolean }
      'md-icon-button': MDProps & { toggle?: boolean }
      'md-filled-icon-button': MDProps
      'md-outlined-icon-button': MDProps
      'md-filled-tonal-icon-button': MDProps
      'md-linear-progress': MDProps & { value?: number; indeterminate?: boolean }
      'md-circular-progress': MDProps & { value?: number; indeterminate?: boolean }
      'md-badge': MDProps & { value?: string | number }
      'md-ripple': MDProps & { unbounded?: boolean }
      'md-focus-ring': MDProps & { visible?: boolean }
    }
  }
}
