import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' : GitHub Pages(프로젝트 페이지/유저 페이지) 어디에 올려도 동작
export default defineConfig({
  base: './',
  plugins: [react()],
})
