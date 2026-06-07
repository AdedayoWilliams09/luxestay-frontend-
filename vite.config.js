// FILE: frontend/vite.config.js
// PURPOSE: Vite configuration with Tailwind CSS plugin

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),  // This adds Tailwind CSS 4 support
  ],
  server: {
    port: 5173,
    open: true,  // Automatically open browser when server starts
  },
})