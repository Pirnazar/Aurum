// URL prefix the app is served under: "/" by default, or e.g. "/aurum/" when
// a reverse proxy mounts Aurum on a sub-path (AURUM_BASE_PATH in .env, passed
// to the Vite build as VITE_BASE_PATH — see vite.config.ts and the frontend
// Dockerfile). Vite exposes it as import.meta.env.BASE_URL, always with a
// trailing slash. Everything that builds an absolute URL — the router and
// every request to /api — goes through this file, so the prefix is applied
// in exactly one place.
export const BASE_URL: string = import.meta.env.BASE_URL || "/";

/** Router basename: the prefix without its trailing slash ("/" stays "/"). */
export const ROUTER_BASENAME: string = BASE_URL.replace(/\/+$/, "") || "/";

/** Absolute URL of an API path, e.g. apiUrl("/accounts") -> "/aurum/api/accounts". */
export function apiUrl(path: string): string {
  return `${BASE_URL}api${path.startsWith("/") ? path : `/${path}`}`;
}
