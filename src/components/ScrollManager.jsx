import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      const scroll = () => {
        const target = document.getElementById(id)
        if (target) target.scrollIntoView({ behavior: 'smooth' })
      }
      const frame = requestAnimationFrame(() => requestAnimationFrame(scroll))
      return () => cancelAnimationFrame(frame)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
