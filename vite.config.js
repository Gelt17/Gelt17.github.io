import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const isUserSite = repoName?.endsWith('.github.io')
const base = repoName && !isUserSite ? `/${repoName}/` : '/'

export default defineConfig({
  plugins: [react()],
  base,
})
