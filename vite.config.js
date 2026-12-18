import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// On GitHub Pages the site lives at https://<user>.github.io/<repo>/,
// so the GitHub Actions workflow sets BASE_PATH=/<repo>/. Vercel uses '/'.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/',
})
