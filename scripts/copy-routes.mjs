// GitHub Pages serves files, not routes. Giving each route its own copy of
// index.html makes direct links and refreshes work with a normal 200 response.
import { copyFileSync, mkdirSync } from 'node:fs'

const routes = ['zomakarb', 'delhi-police', 'bhashini', 'mbcl', 'ventures', 'tech-brief']
for (const route of routes) {
  mkdirSync(`dist/${route}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/${route}/index.html`)
}
copyFileSync('dist/index.html', 'dist/404.html')
console.log(`Copied index.html to ${routes.length} routes and 404.html`)
