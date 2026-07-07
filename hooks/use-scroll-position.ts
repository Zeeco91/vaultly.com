"use client"

import { useEffect, useState } from "react"

/**
 * Tracks whether the page has been scrolled past a threshold.
 * Used to toggle navbar transparency/blur while scrolling.
 */
export function useScrollPosition(threshold = 8) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > threshold)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [threshold])

  return isScrolled
}
