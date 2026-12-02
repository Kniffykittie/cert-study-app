'use client'
import { useEffect } from 'react'

// Keeps the phone's status/navigation bar matched to the active theme's background.
export default function ThemeColorSync() {
  useEffect(() => {
    function apply() {
      const bg = getComputedStyle(document.documentElement).getPropertyValue('--background').trim()
      const meta = document.querySelector('meta[name="theme-color"]')
      if (bg && meta) meta.setAttribute('content', bg)
    }
    apply()
    window.addEventListener('themechange', apply)
    return () => window.removeEventListener('themechange', apply)
  }, [])
  return null
}
