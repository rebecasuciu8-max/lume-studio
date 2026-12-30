import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Project Pages repository URL: https://USERNAME.github.io/lume-studio/
  base: '/lume-studio/',
})
