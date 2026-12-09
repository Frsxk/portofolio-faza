import * as React from "react"
import { MotionConfig } from "motion/react"

import { M3eProvider } from "@/components/m3e/m3e-provider"
import { Toaster } from "@/components/m3e/toast"
import { About } from "./about"
import { Contact } from "./contact"
import { Hero } from "./hero"
import { Nav } from "./nav"
import { Projects } from "./projects"
import { seeds } from "./data"

export function App() {
  React.useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" })
  }, [])

  return (
    <M3eProvider
      colorMode={{ defaultMode: "system", toggleKey: false }}
      theme={{
        defaultTheme: {
          source: { primary: seeds[0].hex, secondary: seeds[0].secondary, tertiary: seeds[0].tertiary },
          variant: "image",
          motion: "expressive",
        },
        persist: false,
      }}
    >
      <MotionConfig reducedMotion="user">
        <Toaster>
          <a
            href="#about"
            className="sr-only z-[70] rounded-full bg-primary px-5 py-3 text-on-primary focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
          >
            Skip to content
          </a>
          <main>
            <Hero />
            <About />
            <Projects />
            <Contact />
          </main>
          <Nav />
        </Toaster>
      </MotionConfig>
    </M3eProvider>
  )
}
