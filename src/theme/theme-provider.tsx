import * as React from "react"

export type ThemeMode = "light" | "dark"

export type ThemeContextValue = {
  mode: ThemeMode
  setMode: (mode: ThemeMode) => void
  toggle: () => void
}

const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined)

export const THEME_STORAGE_KEY = "creately-theme-mode"

const readStoredMode = (): ThemeMode | undefined => {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    return stored === "dark" || stored === "light" ? stored : undefined
  } catch {
    return undefined
  }
}

const resolveInitialMode = (defaultMode: ThemeMode): ThemeMode => {
  if (typeof window === "undefined") return defaultMode
  return readStoredMode() ?? defaultMode
}

export const ThemeProvider: React.FC<{ children: React.ReactNode; defaultMode?: ThemeMode }> = ({
  children,
  defaultMode = "light",
}) => {
  const [mode, setMode] = React.useState<ThemeMode>(() => resolveInitialMode(defaultMode))

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark")
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode)
    } catch {
      // storage unavailable (private mode); theme still applies for this session
    }
  }, [mode])

  React.useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return
      const next = readStoredMode()
      if (next) setMode(next)
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  const toggle = React.useCallback(() => {
    setMode((m) => (m === "light" ? "dark" : "light"))
  }, [])

  const value = React.useMemo(() => ({ mode, setMode, toggle }), [mode, toggle])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

/** Theme mode when a ThemeProvider is mounted; light otherwise (light-only apps skip the provider). */
export const useOptionalThemeMode = (): ThemeMode => React.useContext(ThemeContext)?.mode ?? "light"

export const useThemeMode = (): ThemeContextValue => {
  const ctx = React.useContext(ThemeContext)
  if (!ctx) throw new Error("useThemeMode must be used within ThemeProvider")
  return ctx
}
