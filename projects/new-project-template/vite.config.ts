import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Must match the folder name: the deploy workflow publishes projects/<name>/ at this subpath.
  base: '/pixum-proto-lab/new-project-template/',
  plugins: [react()],
})
