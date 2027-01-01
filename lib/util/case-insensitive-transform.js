import {caseSensitiveTransform} from './case-sensitive-transform.js'

/**
 * Transform a property to an attribute, ignoring case.
 *
 * @param {Record<string, string>} attributes
 *   Attributes.
 * @param {string} property
 *   Property.
 * @returns {string}
 *   Transformed property.
 */
export function caseInsensitiveTransform(attributes, property) {
  return caseSensitiveTransform(attributes, property.toLowerCase())
}
