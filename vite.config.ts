import path from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { viteSingleFile } from "vite-plugin-singlefile"

const m3e = path.resolve(import.meta.dirname, "src/m3e")

// `vite build --mode single` inlines everything into one index.html
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), ...(mode === "single" ? [viteSingleFile()] : [])],
  resolve: {
    alias: [
      { find: /^cn$/, replacement: path.join(m3e, "lib/cn.ts") },
      { find: /^@\/components\/m3e\//, replacement: path.join(m3e, "components") + "/" },
      { find: /^@\/lib\/m3e\//, replacement: path.join(m3e, "lib") + "/" },
      { find: /^@\/hooks\//, replacement: path.join(m3e, "hooks") + "/" },
      { find: /^@\/styles\//, replacement: path.join(m3e, "styles") + "/" },
      { find: /^@\//, replacement: path.resolve(import.meta.dirname, "src") + "/" },
    ],
  },
  build: mode === "single" ? { assetsInlineLimit: 100_000_000, outDir: "dist-single" } : {},
}))
