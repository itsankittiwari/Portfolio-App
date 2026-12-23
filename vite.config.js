import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Output stays in "build", the folder the hosting setup already expects.
export default defineConfig({
  plugins: [react()],
  build: { outDir: 'build' },
})
