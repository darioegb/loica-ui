import pkg from '../../../packages/react/package.json'

export interface DocsVersion {
  /** Text shown in the header. */
  label: string
  /** Where the docs of this version live. */
  href: string
}

/**
 * The docs of the older majors, each built from its own branch and served under `/v1`, `/v2`... (see
 * CONTRIBUTING.md). While the list is empty the header shows only the current version, and with the first
 * entry it becomes a menu.
 */
const archived: DocsVersion[] = [{ href: `${pkg.homepage}v1/`, label: 'v1' }]

export const currentVersion: DocsVersion = { href: './', label: `v${pkg.version}` }

export const versions: DocsVersion[] = [currentVersion, ...archived]
