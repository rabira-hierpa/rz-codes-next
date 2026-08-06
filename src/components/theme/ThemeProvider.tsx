'use client'

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

type ThemeContextValue = {
  theme: Theme
  toggleTheme: () => void
  setTheme: (mode: Theme) => void
  isDark: boolean
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}

/**
 * Theme state for the toggle. The blocking script in layout.tsx already set
 * the class before first paint — we sync React state to match, without the
 * Gatsby FOUC `visibility: hidden` wrapper.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light')

  useEffect(() => {
    const dark = document.documentElement.classList.contains('dark')
    setThemeState(dark ? 'dark' : 'light')
  }, [])

  const apply = useCallback((mode: Theme) => {
    setThemeState(mode)
    localStorage.setItem('theme', mode)
    document.documentElement.classList.toggle('dark', mode === 'dark')
  }, [])

  const toggleTheme = useCallback(() => {
    apply(theme === 'light' ? 'dark' : 'light')
  }, [apply, theme])

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme, setTheme: apply, isDark: theme === 'dark' }}
    >
      {children}
    </ThemeContext.Provider>
  )
}
