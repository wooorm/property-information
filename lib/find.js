/**
 * @import {Schema} from 'property-information'
 */

import {DefinedInfo} from './util/defined-info.js'
import {Info} from './util/info.js'
import {normalize} from './normalize.js'

const own = {}.hasOwnProperty

const cap = /[A-Z]/g
const dash = /-[a-z]/g
const lower = /[a-z]/
const valid = /^data[\w\-.:]+$/i

/**
 * Look up info on a property.
 *
 * In most cases the given `schema` contains info on the property.
 * All standard,
 * most legacy,
 * and some non-standard properties are supported.
 * For these cases,
 * the returned `Info` has hints about the value of the property.
 *
 * `name` can also be a valid data attribute or property,
 * in which case an `Info` object with the correctly cased `attribute` and
 * `property` is returned.
 *
 * `name` can be an unknown attribute,
 * in which case an `Info` object with `attribute` and `property` set to the
 * given name is returned.
 * It is not recommended to provide unsupported legacy or recently specced
 * properties.
 *
 * @param {Schema} schema
 *   Schema;
 *   the `html`, `mathml`, or `svg` export.
 * @param {string} name
 *   An attribute-like or property-like name;
 *   it will be passed through `normalize` to hopefully find the correct info.
 * @returns {Info}
 *   Info.
 */
export function find(schema, name) {
  const normal = normalize(name)

  if (own.call(schema.normal, normal)) {
    return schema.property[schema.normal[normal]]
  }

  let property = name
  let Type = Info

  if (
    normal.length > 4 &&
    normal.slice(0, 4) === 'data' &&
    !lower.test(name.charAt(4)) &&
    valid.test(name)
  ) {
    // Attribute or property.
    if (name.charAt(4) === '-') {
      // Turn it into a property.
      const rest = name.slice(5).replace(dash, camelcase)
      property = 'data' + rest.charAt(0).toUpperCase() + rest.slice(1)
    } else {
      // Turn it into an attribute.
      const rest = name.slice(4)

      if (!/-[a-z]/.test(rest)) {
        let dashes = rest.replace(cap, kebab)

        if (dashes.charAt(0) !== '-') {
          dashes = '-' + dashes
        }

        name = 'data' + dashes
      }
    }

    Type = DefinedInfo
  }

  return new Type(property, name)
}

/**
 * Turn an uppercase letter into a dash and its lowercase form.
 *
 * @param {string} $0
 *   Value.
 * @returns {string}
 *   Kebab.
 */
function kebab($0) {
  return '-' + $0.toLowerCase()
}

/**
 * Turn a dash and a letter into the uppercase form of the letter.
 *
 * @param {string} $0
 *   Value.
 * @returns {string}
 *   Camel.
 */
function camelcase($0) {
  return $0.charAt(1).toUpperCase()
}
