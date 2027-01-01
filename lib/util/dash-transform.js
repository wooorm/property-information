/**
 * Transform a property to an attribute with dashes.
 *
 * @param {Record<string, string>} _
 *   Attributes (unused).
 * @param {string} property
 *   Property.
 * @returns {string}
 *   Transformed property.
 */
export function dashTransform(_, property) {
  return property.replace(/[A-Z]/g, ($0) => '-' + $0.toLowerCase())
}
