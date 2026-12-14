import { createContext, useCallback, useContext, useEffect, useState } from 'react'

/** Thème clair / sombre : mêmes couleurs de marque, seule l'ambiance change. Mémorisé dans localStorage ('aos-theme'). */
const Ctx = createContext({ theme: 'dark', toggle: () => {} })
const current = () => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark')

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(current)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('aos-theme', theme)
    } catch {}
  }, [theme])

  const toggle = useCallback(() => setTheme((t) => (t === 'light' ? 'dark' : 'light')), [])
  return <Ctx.Provider value={{ theme, toggle }}>{children}</Ctx.Provider>
}

export const useTheme = () => useContext(Ctx)
