/**
 * The site is served under a base path (vite.config.ts `base`, e.g. /work/leopard/
 * on pharrgo.com). Public files must be referenced through it, so every
 * root-relative asset path goes through `asset()`.
 */
export const BASE = import.meta.env.BASE_URL

export const asset = (path: string) => BASE + path.replace(/^\//, '')

/** The absolute URL of the site root, e.g. https://pharrgo.com/work/leopard */
export const siteRoot = () => window.location.origin + BASE.replace(/\/$/, '')
