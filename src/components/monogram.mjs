// The glyph contours share edges. Each counter is a hole in the same path.
const letters = [
  {
    name: 'S',
    project: (x,y) => [28 + 1.32*x, 84 + .76*x + 1.52*y],
    contours: [
      [[0,0],[100,0],[100,20],[26,20],[26,40],[100,40],
       [100,100],[0,100],[0,80],[74,80],[74,60],[0,60]]
    ]
  },
  {
    name: 'R',
    project: (x,y) => [28 + 1.32*(x+y), 84 + .76*(y-x)],
    contours: [
      [[0,0],[100,0],[100,60],[73,60],[100,100],[68,100],
       [41,60],[26,60],[26,100],[0,100]],
      [[26,20],[74,20],[74,40],[26,40]]
    ]
  },
  {
    name: 'B',
    project: (x,y) => [160 + 1.32*x, 160 - .76*x + 1.52*y],
    contours: [
      [[0,0],[100,0],[100,39],[84,50],[100,61],[100,100],[0,100]],
      [[26,20],[74,20],[74,40],[26,40]],
      [[26,60],[74,60],[74,80],[26,80]]
    ]
  }
]

function glyph({name, project, contours}) {
  const d = contours.map(points => 'M' + points.map(point =>
    project(...point).map(value => +value.toFixed(2)).join(' ')
  ).join('L') + 'Z').join('')
  return `<g data-letter="${name}">
    <path class="footer-logo-path" fill="#fa3600" d="${d}"/>
    <path class="footer-logo-stroke" fill="none" stroke="currentColor" stroke-width="9" stroke-linejoin="round" pointer-events="none" d="${d}"/>
  </g>`
}

export function monogram() {
  return `<svg class="footer-logo-svg" role="img" aria-label="SRB" viewBox="0 0 320 320" width="100%" style="clip-path:polygon(50% .875%,92.66% 25.4375%,92.66% 74.5625%,50% 99.125%,7.34% 74.5625%,7.34% 25.4375%)" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg">${letters.map(glyph).join('')}</svg>`
}
