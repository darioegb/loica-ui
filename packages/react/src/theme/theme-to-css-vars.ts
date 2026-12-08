import { getContrastRatio, getDarkenColor, getLightenColor } from '../utils/colors'
import type { SchemeToken } from './shared.types'
import type { TextStyle, Theme } from './theme.types'

const PREFIX = '--loica'

type TokenRecord = Record<string, string | number>

const WHITE = '#ffffff'
const BLACK = '#000000'
const AA_NORMAL_TEXT = 4.5

const isDarkSurface = (surface: string): boolean =>
  getContrastRatio(WHITE, surface) >= getContrastRatio(BLACK, surface)

// Light hues (e.g. warning) keep their base shade with dark text instead of darkening the fill.
function pickSolidPair(shades: TokenRecord): { bg: string; fg: string } {
  for (const key of ['500', '600', '700']) {
    const color = String(shades[key])
    if (getContrastRatio(WHITE, color) >= AA_NORMAL_TEXT) return { bg: color, fg: WHITE }
  }
  const base = String(shades['500'])
  if (getContrastRatio(BLACK, base) >= AA_NORMAL_TEXT) return { bg: base, fg: BLACK }
  for (const key of ['800', '900']) {
    const color = String(shades[key])
    if (getContrastRatio(WHITE, color) >= AA_NORMAL_TEXT) return { bg: color, fg: WHITE }
  }
  return { bg: String(shades['900']), fg: WHITE }
}

// Darkens the ramp on light themes and lightens it on dark ones until AA holds on every surface.
function pickTextOnSurface(shades: TokenRecord, surfaces: string[]): string {
  const dark = isDarkSurface(surfaces[0])
  const order = dark
    ? ['500', '400', '300', '200', '100', '50']
    : ['500', '600', '700', '800', '900', '950']
  for (const key of order) {
    const color = String(shades[key])
    if (surfaces.every((surface) => getContrastRatio(color, surface) >= AA_NORMAL_TEXT))
      return color
  }
  return String(shades[dark ? '50' : '950'])
}

function flatten(prefix: string, record: TokenRecord, target: Record<string, string>): void {
  for (const [key, value] of Object.entries(record)) {
    target[`${prefix}-${key}`] = String(value)
  }
}

const toKebab = (key: string): string =>
  key.replace(/(?<lower>[a-z0-9])(?<upper>[A-Z])/g, '$<lower>-$<upper>').toLowerCase()

const toKebabKeys = (record: TokenRecord): TokenRecord =>
  Object.fromEntries(Object.entries(record).map(([key, value]) => [toKebab(key), value]))

/**
 * Flattens a resolved Theme into a map of CSS custom properties
 * (e.g. `--loica-color-primary-solid`, `--loica-space-4`, `--loica-radius-2`). The shades of a color
 * scheme are not variables: the theme derives from them the colors of every `SchemeToken`.
 * Custom color schemes added via module augmentation are included automatically.
 */
export function themeToCssVars(theme: Theme): Record<string, string> {
  const vars: Record<string, string> = {}

  const { background, surface, surfaceMuted } = theme.semantic
  const surfaces = [background, surface, surfaceMuted]
  const darkSurface = isDarkSurface(background)
  const colors = theme.colors as unknown as Record<string, TokenRecord>
  for (const [scheme, shades] of Object.entries(colors)) {
    const { bg: solid, fg: onSolid } = pickSolidPair(shades)
    const text = pickTextOnSurface(shades, surfaces)
    const tint = String(shades[darkSurface ? '900' : '100'])
    const tintStrong = String(shades[darkSurface ? '800' : '200'])
    const derived: Record<SchemeToken, string> = {
      solid,
      'solid-contrast': onSolid,
      'solid-hover': getDarkenColor(solid, 12),
      'solid-active': getDarkenColor(solid, 24),
      text,
      'text-hover': darkSurface ? getLightenColor(text, 12) : getDarkenColor(text, 12),
      'text-active': darkSurface ? getLightenColor(text, 24) : getDarkenColor(text, 24),
      tint,
      'tint-strong': tintStrong,
      'tint-text': pickTextOnSurface(shades, [tint, tintStrong]),
    }
    for (const [token, value] of Object.entries(derived)) {
      vars[`${PREFIX}-color-${scheme}-${token}`] = value
    }
  }

  const semantic = theme.semantic as unknown as Record<string, string>
  for (const [key, value] of Object.entries(semantic)) {
    vars[`${PREFIX}-${toKebab(key)}`] = value
  }

  vars[`${PREFIX}-font-family`] = theme.typography.fontFamily
  vars[`${PREFIX}-font-family-mono`] = theme.typography.fontFamilyMono
  flatten(`${PREFIX}-font-size`, theme.typography.fontSizes as unknown as TokenRecord, vars)
  flatten(`${PREFIX}-font-weight`, theme.typography.fontWeights as unknown as TokenRecord, vars)
  flatten(`${PREFIX}-line-height`, theme.typography.lineHeights as unknown as TokenRecord, vars)
  flatten(
    `${PREFIX}-letter-spacing`,
    theme.typography.letterSpacings as unknown as TokenRecord,
    vars,
  )
  for (const [name, style] of Object.entries(
    theme.textStyles as unknown as Record<string, TextStyle>,
  )) {
    vars[`${PREFIX}-text-${name}-size`] = style.fontSize
    vars[`${PREFIX}-text-${name}-weight`] = String(style.fontWeight)
    vars[`${PREFIX}-text-${name}-line-height`] = String(style.lineHeight)
    vars[`${PREFIX}-text-${name}-letter-spacing`] = style.letterSpacing
  }
  for (const [key, value] of Object.entries(theme.spaces)) {
    vars[`${PREFIX}-space-${key.replace('.', '-')}`] = value
  }
  flatten(`${PREFIX}-radius`, theme.radii, vars)
  flatten(`${PREFIX}-z`, theme.zIndices as unknown as TokenRecord, vars)
  flatten(`${PREFIX}-shadow`, theme.shadows as unknown as TokenRecord, vars)
  flatten(`${PREFIX}-container`, theme.containers as unknown as TokenRecord, vars)
  flatten(`${PREFIX}-duration`, theme.motion.durations, vars)
  flatten(`${PREFIX}-easing`, toKebabKeys(theme.motion.easings), vars)
  flatten(`${PREFIX}-focus-ring`, theme.focusRing as unknown as TokenRecord, vars)
  flatten(`${PREFIX}-border-width`, theme.borderWidths as unknown as TokenRecord, vars)
  flatten(`${PREFIX}-control-height`, theme.controlHeights as unknown as TokenRecord, vars)
  flatten(`${PREFIX}-opacity`, theme.opacities as unknown as TokenRecord, vars)
  flatten(`${PREFIX}-overlay`, theme.overlays as unknown as TokenRecord, vars)
  flatten(`${PREFIX}-target`, theme.targets as unknown as TokenRecord, vars)
  flatten(`${PREFIX}-field`, toKebabKeys(theme.fields as unknown as TokenRecord), vars)

  return vars
}
