import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // ใช้โฟลเดอร์ cache ใหม่ เพราะ node_modules/.vite เดิมถูกสร้างโดย Codex sandbox และลบไม่ได้
  cacheDir: 'node_modules/.vite-cache',
})
