import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFile } from 'node:fs/promises'

const githubPagesSpaFallback = {
  name: 'github-pages-spa-fallback',
  apply: 'build',
  async closeBundle() {
    await copyFile('dist/index.html', 'dist/404.html')
  },
}

export default defineConfig(({ command }) => ({
  base: command === 'serve' ? '/' : '/my-portfolio/',
  plugins: [react(), githubPagesSpaFallback],
}))