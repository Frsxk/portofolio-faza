import { describe, expect, it } from "vitest"

import paletteCss from "@/styles/palette.css?raw"
import { tidalInkTheme } from "@/lib/design/theme.config"
import { themeCss } from "@/lib/m3e/color"

function colorRoles(css: string) {
  const roles: Record<string, Record<string, string>> = {}
  for (const block of css.matchAll(/(:root|\.dark)\s*\{([^}]*)\}/g)) {
    const selector = block[1]
    const declarations = (roles[selector] ??= {})
    for (const role of block[2].matchAll(/(--md-sys-color-[\w-]+):\s*([^;]+);/g)) {
      declarations[role[1]] = role[2].trim().toLowerCase()
    }
  }
  return roles
}

describe("Tidal Ink palette", () => {
  // The site serves palette.css instead of generating colors at runtime, so
  // the file must stay equal to what the theme config generates.
  it("matches every color role generated from theme.config.ts, in light and dark", () => {
    const generated = colorRoles(
      themeCss({
        source: tidalInkTheme.source,
        variant: tidalInkTheme.variant,
        contrast: tidalInkTheme.contrast,
        spec: tidalInkTheme.spec,
      })
    )
    const palette = colorRoles(paletteCss)

    for (const selector of [":root", ".dark"]) {
      expect(Object.keys(generated[selector] ?? {}).length).toBeGreaterThan(40)
      for (const [role, value] of Object.entries(generated[selector])) {
        expect({ selector, role, value: palette[selector]?.[role] }).toEqual({ selector, role, value })
      }
    }
  })
})
