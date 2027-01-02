// Each transition plugin expects its dependencies to have loaded synchronously.
const dependencies = [
  'jquery-3.5.1.min.dc5e7f18c8.js',
  'lenis.min.js',
  'gsap.min.js',
  'ScrollTrigger.min.js',
  'SplitText.min.js',
  'TextPlugin.min.js',
  'core.js',
  'prefetch.js',
  'swiper-bundle.min.js',
]

export function scripts(route) {
  const base = route === 'home' ? '' : '/'
  const tags = dependencies.map(file => `<script src="${base}assets/${file}"></script>`)
  tags.push(`<script src="${base}motion.js" type="module"></script>`)
  return '</div>\n' + tags.join('') + '</body></html>'
}
