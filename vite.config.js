import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path' //  add this line

export default defineConfig({
  plugins: [
    react(),
    tailwindcss({
      config: path.resolve('./tailwind.config.js'), // ensures Tailwind reads your config
    }),
  ],
})
