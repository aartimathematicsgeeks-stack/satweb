import { appConfig } from './config';

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '0.0.0.0', '[::1]']);

function isLocalOrIp(hostname: string): boolean {
  return (
    LOCAL_HOSTS.has(hostname) ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname) ||
    hostname.startsWith('[')
  );
}

/**
 * The canonical public origin for SEO (canonical links, Open Graph, sitemap, JSON-LD).
 *
 * Production serves the site on `www.` (the apex 308-redirects there), so an apex host such as
 * `example.com` is normalized to `https://www.example.com`. Public hosts are always
 * https. Local and IP hosts (dev, CI) are returned unchanged. Subdomains (`app.example.com`,
 * `*.vercel.app` previews) are kept as they are.
 *
 * Auth redirect URLs deliberately keep using `appConfig.siteUrl` (they must match the Supabase
 * allow-list exactly); only SEO output goes through this.
 */
export function canonicalOrigin(raw: string): string {
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return raw.replace(/\/+$/, '');
  }
  const host = url.hostname.toLowerCase();
  if (isLocalOrIp(host)) return url.origin;
  const labels = host.split('.');
  const apex = labels.length === 2;
  const hostname = apex ? `www.${host}` : host;
  const port = url.port ? `:${url.port}` : '';
  return `https://${hostname}${port}`;
}

/** Canonical origin of this deployment, e.g. `https://sat.mathematicsgeek.com`. */
export const siteOrigin = canonicalOrigin(appConfig.siteUrl);

/** Absolute canonical URL for a site path ("/" → origin + "/"). */
export function absoluteUrl(path: string, origin: string = siteOrigin): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${origin}${p}`;
}
