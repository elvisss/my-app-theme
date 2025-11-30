'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'

export const ThemeSwitch = () => {
  const { theme, setTheme } = useTheme()
  const [isMounted, setIsMounted] = useState(false);


  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <>
    <select value={theme} onChange={e => setTheme(e.target.value)}>
      <option value="system">System</option>
      <option value="light">Personas</option>
      <option value="dark">Dark</option>
      <option value="theme-empresas">Empresas</option>
      <option value="theme-empresas-dark">Empresas dark</option>
    </select>
    </>
  )
}
