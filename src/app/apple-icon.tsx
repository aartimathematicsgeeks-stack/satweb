import { ImageResponse } from 'next/og';
import { badgeDataUrl } from '@/components/brand/badge-data';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/** Home-screen icon (iOS "Add to Home Screen"): the Mathematics Geeks badge on white. */
export default async function AppleIcon() {
  const badge = await badgeDataUrl();
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#FFFFFF',
      }}
    >
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img src={badge} width={160} height={145} />
    </div>,
    size,
  );
}
