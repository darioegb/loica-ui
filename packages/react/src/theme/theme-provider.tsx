'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useEffect, useId, useMemo, useState } from 'react'
import { deepMerge } from '../utils/merge'
import { defaultDarkTheme, defaultTheme } from './config'
import type { DeepPartial, Theme } from './theme.types'
import type { ColorMode, ColorModeSetting, ThemeContextValue } from './theme-context'
import { useApplyToBody } from './apply-to-body'
import { ThemeContext } from './theme-context'
import { ThemeRootContext } from './theme-root'
import { getCssVarOverrides, getDefaultCssVars } from './default-css-vars'
import { preHydrationCss } from './pre-hydration-css'
import { themeToCssVars } from './theme-to-css-vars'
import { DEFAULT_LAYERS, LayerOrder } from '../overlay/styles'

export { useTheme } from './theme-context'
export type { ColorMode, ColorModeSetting, ThemeContextValue } from './theme-context'

export interface ThemeProviderProps {
  children: ReactNode
  theme?: DeepPartial<Theme>
  darkTheme?: DeepPartial<Theme>
  defaultColorMode?: ColorModeSetting
  /** Theme document.body and set data-loica-color-mode on <html> for full-page theming. Default true; set false for nested providers. */
  applyToBody?: boolean
  className?: string
  /** The order of the cascade layers of the page, which has to name `loica`. */
  layers?: string
  style?: CSSProperties
}

export function ThemeProvider({
  children,
  theme,
  darkTheme,
  defaultColorMode = 'light',
  applyToBody = true,
  className = '',
  layers = DEFAULT_LAYERS,
  style,
}: Readonly<ThemeProviderProps>): ReactNode {
  const lightTheme = useMemo(() => deepMerge<Theme>(defaultTheme, (theme ?? {}) as Theme), [theme])
  const resolvedDarkTheme = useMemo(
    () =>
      deepMerge<Theme>(
        deepMerge<Theme>(lightTheme, defaultDarkTheme as Theme),
        (darkTheme ?? {}) as Theme,
      ),
    [lightTheme, darkTheme],
  )

  const [setting, setSetting] = useState<ColorModeSetting>(defaultColorMode)
  const [root, setRoot] = useState<HTMLDivElement | null>(null)
  const [resolvedMode, setResolvedMode] = useState<ColorMode>(
    defaultColorMode === 'system' ? 'light' : defaultColorMode,
  )
  const colorMode = resolvedMode

  // 'system' is resolved on the client to keep server render deterministic.
  useEffect(() => {
    if (setting !== 'system') {
      setResolvedMode(setting)
      return
    }
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const sync = (): void => setResolvedMode(query.matches ? 'dark' : 'light')
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [setting])

  const activeTheme = colorMode === 'dark' ? resolvedDarkTheme : lightTheme
  const cssVars = useMemo(
    () => getCssVarOverrides(themeToCssVars(activeTheme), getDefaultCssVars(colorMode)),
    [activeTheme, colorMode],
  )

  useApplyToBody(
    applyToBody,
    colorMode,
    activeTheme.semantic.background,
    activeTheme.semantic.foreground,
  )

  const id = useId()
  const pageCss = useMemo(
    () =>
      preHydrationCss({
        applyToBody,
        dark: resolvedDarkTheme,
        id,
        light: lightTheme,
        mode: colorMode,
        setting,
      }),
    [applyToBody, colorMode, id, lightTheme, resolvedDarkTheme, setting],
  )

  const value = useMemo<ThemeContextValue>(
    () => ({ theme: activeTheme, colorMode, setColorMode: setSetting }),
    [activeTheme, colorMode],
  )

  return (
    <ThemeContext.Provider value={value}>
      <LayerOrder layers={layers} />
      <div
        className={`loica-root ${className}`.trim()}
        data-loica-color-mode={colorMode}
        data-loica-system={setting === 'system' ? id : undefined}
        ref={setRoot}
        style={{
          ...(cssVars as CSSProperties),
          backgroundColor: 'var(--loica-background)',
          color: 'var(--loica-foreground)',
          colorScheme: colorMode,
          ...style,
        }}
      >
        {pageCss ? <style>{pageCss}</style> : null}
        <ThemeRootContext.Provider value={root}>{children}</ThemeRootContext.Provider>
      </div>
    </ThemeContext.Provider>
  )
}
