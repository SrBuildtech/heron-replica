// Each face uses the same 132-unit square. Project points before stroking
// to keep the line weight constant across all three planes.
const faces = [
  {
    letter: 'S',
    project: (x, y) => [28 + x, 84 + (x + 2*y)*76/132],
    strokes: [[[100,42],[100,29],[32,29],[32,66],[100,66],[100,103],[32,103],[32,90]]]
  },
  {
    letter: 'R',
    project: (x, y) => [160 + x - y, 8 + (x + y)*76/132],
    strokes: [[[35,105],[35,27],[98,27],[98,65],[35,65]], [[65,65],[103,105]]]
  },
  {
    letter: 'B',
    project: (x, y) => [160 + x, 160 + (2*y - x)*76/132],
    strokes: [[[32,29],[91,29],[99,37],[99,58],[91,66],[100,74],[100,95],[92,103],[32,103],[32,29]], [[32,66],[91,66]]]
  }
]

function path(points, project) {
  return 'M' + points.map(point => project(...point).map(n => +n.toFixed(2)).join(' ')).join('L')
}

export function monogram() {
  const panels = faces.map(({project}) =>
    `<path class="footer-logo-path" d="${path([[0,0],[132,0],[132,132],[0,132]],project)}Z"/>`
  )
  const letters = faces.map(({letter, project, strokes}) =>
    `<path data-letter="${letter}" d="${strokes.map(line => path(line,project) + (letter === "B" && line.length > 2 ? "Z" : "")).join('')}"/>`
  )
  return `<svg class="footer-logo-svg" role="img" aria-label="SRB" viewBox="0 0 320 320" width="100%" xmlns="http://www.w3.org/2000/svg">
    <g fill="#fa3600">${panels.join('')}</g>
    <g class="footer-logo-stroke" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="butt" pointer-events="none">
      <path d="M160 8L292 84V236L160 312L28 236V84ZM28 84L160 160L292 84M160 160V312"/>
      ${letters.join('')}
    </g>
  </svg>`
}
