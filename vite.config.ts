import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // GitHub Pages serves the site from /habitpal/. Local development stays at the root.
  base: command === 'build' || isPreview ? '/habitpal/' : '/',
  plugins: [react()],
}))
