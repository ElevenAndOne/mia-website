import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Static-site generation is driven by `vite-react-ssg build` (see package.json),
// which pre-renders every route in src/routes.jsx to fully-formed HTML so the
// marketing content is crawlable by search engines without running JS.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Inline small assets, keep the HTML payload lean for first paint / SEO.
    assetsInlineLimit: 2048,
  },
})
