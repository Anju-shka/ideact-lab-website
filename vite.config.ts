import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ["react", "react-dom"],   // ✅ Prevent duplicate React instances
  },
  optimizeDeps: {
    include: ["react", "react-dom"],  // ✅ Ensure React is optimized
  },
})
