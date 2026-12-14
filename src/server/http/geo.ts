/** ISO 3166-1 alpha-2 country of the visitor from the CDN (Vercel), when present. */
export function requestCountry(req: Request): string | null {
  const v = req.headers.get('x-vercel-ip-country')?.trim().toUpperCase();
  return v && /^[A-Z]{2}$/.test(v) ? v : null;
}
