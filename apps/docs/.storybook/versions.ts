import pkg from '../../../packages/react/package.json'

export interface DocsVersion {
  /** Text shown in the header. */
  label: string
  /** Where the docs of this version live. */
  href: string
}

/** These docs are served under `/v1`, and the root of the site has the ones of the latest major. */
const latest: DocsVersion = { href: pkg.homepage, label: 'v2' }

export const currentVersion: DocsVersion = { href: './', label: `v${pkg.version}` }

export const versions: DocsVersion[] = [latest, currentVersion]
