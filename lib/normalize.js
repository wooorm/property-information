/**
 * Get the cleaned case insensitive form of an attribute or property.
 *
 * @param {string} name
 *   An attribute-like or property-like name.
 * @returns {string}
 *   Value that can be used to look up the properly cased property on a
 *   `Schema`.
 */
export function normalize(name) {
  return name.toLowerCase()
}
