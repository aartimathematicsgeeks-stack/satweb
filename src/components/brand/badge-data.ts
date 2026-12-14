import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

/** The Mathematics Geeks badge as a data URL, for generated images (next/og). */
export async function badgeDataUrl(): Promise<string> {
  const png = await readFile(join(process.cwd(), 'public/brand/badge-512.png'));
  return `data:image/png;base64,${png.toString('base64')}`;
}

/** Inter ExtraBold (SIL Open Font License), the headline face, for generated images. */
export function interExtraBold(): Promise<Buffer> {
  return readFile(join(process.cwd(), 'assets/fonts/Inter-ExtraBold.ttf'));
}
