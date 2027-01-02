import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'

function publish(path, content) {
  const destination = join('dist', path)
  mkdirSync(dirname(destination), { recursive: true })
  writeFileSync(destination, content)
}

// Compose the complete DOM before any animation or page-transition code runs.
for (const file of readdirSync('src/pages').filter(name => name.endsWith('.mjs'))) {
  const route = file.slice(0, -4)
  const { default: components } = await import('../src/pages/' + file)
  const html = components.map(render => render(route)).join('')
  publish(route === 'home' ? 'index.html' : route + '/index.html', html)
}

// Preserve cascade order and keep CSS URLs relative to the site root.
const styles = readdirSync('src/styles').filter(name => /^\d+-.+\.css$/.test(name)).sort()
publish('main.css', styles.map(name =>
  readFileSync(join('src/styles', name), 'utf8').replaceAll('}\n', '}')
).join(''))
for (const name of ['fix.css', 'footer.css']) {
  cpSync(join('src/styles', name), join('dist', name))
}
cpSync('motion.js', 'dist/motion.js')
const excluded = new Set(readFileSync('.vercelignore','utf8').split(/\r?\n/))
cpSync('assets', 'dist/assets', { recursive: true, filter: path => !excluded.has(path) })
