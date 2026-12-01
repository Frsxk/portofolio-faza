import type { ReactNode } from "react"
import { MotionConfig } from "motion/react"

import { ColorModeProvider } from "@/components/m3e/color-mode-provider"
import { Toaster } from "@/components/m3e/sonner"

/*
 * Only light/dark mode is set at runtime. The Tidal Ink colors come from
 * src/styles/palette.css, which holds exactly what M3ThemeProvider would
 * generate from src/lib/design/theme.config.ts (a test checks this), so the
 * site skips that provider and the color-generation library it pulls in.
 * Motion and shape already default to expressive and scale 1 in m3e.css.
 */
export function DesignProviders({ children }: { children: ReactNode }) {
  return (
    <ColorModeProvider defaultMode="system" toggleKey={false}>
      <MotionConfig reducedMotion="user">
        {children}
        <Toaster position="bottom-center" />
      </MotionConfig>
    </ColorModeProvider>
  )
}
