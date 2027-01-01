/**
 * @import {Schema} from 'property-information'
 */

import fs from 'node:fs/promises'
import alphaSort from 'alpha-sort'
import {aria} from '../lib/aria.js'
import {html} from '../lib/html.js'
import {mathml} from '../lib/mathml.js'
import {svg} from '../lib/svg.js'
import {xlink} from '../lib/xlink.js'
import {xmlns} from '../lib/xmlns.js'
import {xml} from '../lib/xml.js'
import {reactData} from './react-data.js'

/** @type {Record<string, Schema>} */
const schemas = {aria, html, svg, xlink, xmlns, xml}

/** @type {Record<string, string>} */
const hastPropertyToReact = {}

for (const [type, map] of Object.entries(reactData)) {
  const info = schemas[type]

  for (const [normal, react] of Object.entries(map)) {
    const property = info.normal[normal]

    if (property && react !== property) {
      hastPropertyToReact[property] = react
    }
  }
}

// React has no list for MathML but it passes names through.
// Skip names shared with HTML or SVG: this map is for all spaces, so changing
// them here would affect those too (such as `fontFamily`, `onClick`).
for (const [property, info] of Object.entries(mathml.property)) {
  if (
    info.space === 'mathml' &&
    property !== info.attribute &&
    !(property in html.property) &&
    !(property in svg.property)
  ) {
    hastPropertyToReact[property] = info.attribute
  }
}

/** @type {Array<string>} */
const lowercase = []
/** @type {Record<string, string>} */
const other = {}
const sorted = Object.keys(hastPropertyToReact).sort(alphaSort())

for (const key of sorted) {
  if (hastPropertyToReact[key] === key.toLowerCase()) {
    lowercase.push(key)
  } else {
    other[key] = hastPropertyToReact[key]
  }
}

await fs.writeFile(
  new URL('../lib/hast-to-react.js', import.meta.url),
  [
    '/**',
    ' * Special cases for React (`Record<string, string>`).',
    ' *',
    ' * hast is close to React but differs in a couple of cases.',
    ' * To get a React property from a hast property,',
    ' * check if it is in `hastToReact`.',
    ' * If it is, use the corresponding value;',
    ' * otherwise, use the hast property.',
    ' *',
    ' * @type {Record<string, string>}',
    ' */',
    'export const hastToReact = ' + JSON.stringify(other, undefined, 2),
    '',
    'const lowercase = ' + JSON.stringify(lowercase, undefined, 2),
    '',
    'for (const property of lowercase) {',
    '  hastToReact[property] = property.toLowerCase()',
    '}',
    ''
  ].join('\n')
)
