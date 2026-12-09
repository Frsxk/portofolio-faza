import * as React from "react"
import { motion, useReducedMotion } from "motion/react"

import { Button } from "@/components/m3e/button"
import { useColorMode } from "@/components/m3e/color-mode-provider"
import { Icon } from "@/components/m3e/icon"
import { FloatingToolbar } from "@/components/m3e/toolbar"
import { cn } from "@/lib/m3e/cn"

const ITEMS = [
  { id: "home", label: "Home", icon: "home" },
  { id: "about", label: "About", icon: "person" },
  { id: "projects", label: "Projects", icon: "work" },
  { id: "contact", label: "Contact", icon: "mail" },
] as const

function useActiveSection() {
  const [active, setActive] = React.useState<string>("home")
  React.useEffect(() => {
    const seen = new Map<string, number>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0)
        let best = "home"
        let bestRatio = 0
        for (const { id } of ITEMS) {
          const r = seen.get(id) ?? 0
          if (r > bestRatio) {
            best = id
            bestRatio = r
          }
        }
        if (bestRatio > 0) setActive(best)
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.01, 0.1, 0.3, 0.6, 1] }
    )
    for (const { id } of ITEMS) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])
  return active
}

export function Nav() {
  const active = useActiveSection()
  const reduce = useReducedMotion()
  const { resolvedMode, toggleMode } = useColorMode()

  return (
    <motion.nav
      aria-label="Sections"
      className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3"
      initial={reduce ? false : { y: 120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20, delay: 1.6 }}
    >
      <FloatingToolbar variant="vibrant" className="gap-1">
        {ITEMS.map((item) => {
          const on = active === item.id
          return (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              aria-current={on ? "true" : undefined}
              aria-label={item.label}
              layout
              transition={{ type: "spring", stiffness: 420, damping: 30 }}
              className={cn(
                "state-layer relative flex h-12 items-center justify-center gap-2 rounded-full text-label-large outline-none focus-ring",
                on ? "px-4 text-on-surface" : "w-12 text-on-primary-container"
              )}
            >
              {on && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-surface-container"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                />
              )}
              <motion.span layout="position" className="relative inline-flex">
                <Icon name={item.icon} fill={on} size={24} />
              </motion.span>
              {on && (
                <motion.span
                  className="relative hidden sm:inline"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 }}
                >
                  {item.label}
                </motion.span>
              )}
            </motion.a>
          )
        })}
        <span className="mx-1 h-6 w-px bg-on-primary-container/25" aria-hidden />
        <Button
          variant="text"
          size="icon"
          className="size-12 text-on-primary-container"
          aria-label={resolvedMode === "dark" ? "Use light theme" : "Use dark theme"}
          onClick={toggleMode}
        >
          <motion.span
            key={resolvedMode}
            className="inline-flex"
            initial={reduce ? false : { rotate: -120, scale: 0.4 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 14 }}
          >
            <Icon name={resolvedMode === "dark" ? "light-mode" : "dark-mode"} size={24} />
          </motion.span>
        </Button>
      </FloatingToolbar>
    </motion.nav>
  )
}
