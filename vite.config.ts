import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Single-page внутренний документ. base — через VITE_BASE_PATH для деплоя в
// подпапку inshinlab.com/yasno-growth-strategy/. По умолчанию '/' — удобно для
// dev и preview. Деплой-сборка: VITE_BASE_PATH=/yasno-growth-strategy/ npm run build
const basePath = process.env.VITE_BASE_PATH ?? '/'

export default defineConfig({
  base: basePath,
  plugins: [react()],
})
