import { defineConfig, mergeConfig } from "vitest/config"

import viteConfig from "./vite.config.ts"

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      setupFiles: ["./src/test/setup.ts"],
      // Vitest blanks CSS imports by default. palette.test.ts reads this file
      // with ?raw to compare it against the generated scheme.
      css: { include: [/palette\.css/] },
      clearMocks: true,
      restoreMocks: true,
      server: {
        deps: {
          inline: ["@material/material-color-utilities"],
        },
      },
      environmentOptions: {
        jsdom: { url: "http://localhost/", pretendToBeVisual: true },
      },
    },
  }),
)
