import { createContext, useMemo, useState } from 'react'

const ThemeContext = createContext(null)

const STORAGE_KEY = 'donezora_theme'

const presets = {
  sunset: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)',
  ocean: 'linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%)',
  violet: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)',
}

const defaultTheme = {
  mode: 'light',
  preset: 'sunset',
  customStart: '#5ee7df',
  customEnd: '#b490ca',
}

function getInitialTheme() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return defaultTheme

  try {
    const parsed = JSON.parse(raw)
    return { ...defaultTheme, ...parsed }
  } catch {
    return defaultTheme
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)

  const gradient =
    theme.preset === 'custom'
      ? `linear-gradient(135deg, ${theme.customStart} 0%, ${theme.customEnd} 100%)`
      : presets[theme.preset]

  const setMode = (mode) => {
    setTheme((prev) => {
      const next = { ...prev, mode }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const setPreset = (preset) => {
    setTheme((prev) => {
      const next = { ...prev, preset, mode: 'gradient' }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const setCustomGradient = (customStart, customEnd) => {
    setTheme((prev) => {
      const next = {
        ...prev,
        mode: 'gradient',
        preset: 'custom',
        customStart,
        customEnd,
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const value = useMemo(
    () => ({ theme, gradient, presets, setMode, setPreset, setCustomGradient }),
    [theme, gradient],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export { ThemeContext }
