"use client"
import { useEffect } from "react"

export default function ForceDark() {
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.add("dark")
      document.documentElement.style.colorScheme = "dark"
    }
  }, [])
  return null
}
