/**
 * Special cases for React (`Record<string, string>`).
 *
 * hast is close to React but differs in a couple of cases.
 * To get a React property from a hast property,
 * check if it is in `hastToReact`.
 * If it is, use the corresponding value;
 * otherwise, use the hast property.
 *
 * @type {Record<string, string>}
 */
export const hastToReact = {
  classId: 'classID',
  definitionUrl: 'definitionURL',
  itemId: 'itemID',
  strokeDashArray: 'strokeDasharray',
  strokeDashOffset: 'strokeDashoffset',
  strokeLineCap: 'strokeLinecap',
  strokeLineJoin: 'strokeLinejoin',
  strokeMiterLimit: 'strokeMiterlimit',
  xLinkActuate: 'xlinkActuate',
  xLinkArcRole: 'xlinkArcrole',
  xLinkHref: 'xlinkHref',
  xLinkRole: 'xlinkRole',
  xLinkShow: 'xlinkShow',
  xLinkTitle: 'xlinkTitle',
  xLinkType: 'xlinkType',
  xmlnsXLink: 'xmlnsXlink'
}

const lowercase = [
  'accentUnder',
  'actionType',
  'alignmentScope',
  'altText',
  'attributionSrc',
  'charAlign',
  'charSpacing',
  'columnAlign',
  'columnLines',
  'columnSpacing',
  'columnSpan',
  'columnWidth',
  'crossOut',
  'dataType',
  'decimalPoint',
  'denomAlign',
  'displayStyle',
  'equalColumns',
  'equalRows',
  'frameSpacing',
  'groupAlign',
  'indentAlign',
  'indentAlignFirst',
  'indentAlignLast',
  'indentShift',
  'indentShiftFirst',
  'indentShiftLast',
  'indentTarget',
  'infixLineBreakStyle',
  'lQuote',
  'lSpace',
  'largeOp',
  'leftOverhang',
  'lineBreak',
  'lineBreakMultChar',
  'lineBreakStyle',
  'lineLeading',
  'lineThickness',
  'longDivStyle',
  'mathBackground',
  'mathColor',
  'mathSize',
  'mathVariant',
  'maxSize',
  'mediumMathSpace',
  'minLabelSpacing',
  'minSize',
  'movableLimits',
  'msLineThickness',
  'nArgs',
  'numAlign',
  'rQuote',
  'rSpace',
  'rightOverhang',
  'rowAlign',
  'rowLines',
  'rowSpacing',
  'scriptLevel',
  'scriptMinSize',
  'scriptSizeMultiplier',
  'stackAlign',
  'subscriptShift',
  'superscriptShift',
  'thickMathSpace',
  'thinMathSpace',
  'typeOf',
  'vOffset',
  'veryThickMathSpace',
  'veryThinMathSpace',
  'veryVeryThickMathSpace',
  'veryVeryThinMathSpace'
]

for (const property of lowercase) {
  hastToReact[property] = property.toLowerCase()
}
