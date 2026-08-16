/**
 * The app has no server. Views keep calling `api.*` exactly as before; the
 * implementation now reads and writes localStorage instead of doing fetches.
 * Calls stay awaited at the call sites, which works unchanged on plain values.
 */
export { store as api } from './lib/store'
