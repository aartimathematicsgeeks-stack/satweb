import { ImageResponse } from 'next/og';
import { badgeDataUrl, interExtraBold } from '@/components/brand/badge-data';
import { brand } from '@/lib/config';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${brand.productName} by ${brand.companyName}: Digital SAT preparation`;

/** Social share card (WhatsApp, LinkedIn, X, etc.), in the Mathematics Geeks style. */
export default async function OpengraphImage() {
  const [badge, inter] = await Promise.all([badgeDataUrl(), interExtraBold()]);
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '72px 96px',
        background: 'linear-gradient(135deg, #ECFEFF 0%, #F9FAFB 50%, #FFFBEB 100%)',
        fontFamily: 'Inter',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 184,
            height: 184,
            borderRadius: 92,
            background: '#FFFFFF',
            boxShadow: '0 8px 30px rgba(17, 24, 39, 0.12)',
          }}
        >
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <img src={badge} width={150} height={136} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 96,
              fontWeight: 800,
              letterSpacing: -2,
              backgroundImage: 'linear-gradient(90deg, #0E7490, #D97706)',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            {brand.productName}
          </div>
          <div style={{ display: 'flex', marginTop: 8, fontSize: 32, color: '#6B7280' }}>
            by&nbsp;<span style={{ color: '#B45309' }}>{brand.companyName}</span>
          </div>
        </div>
      </div>
      <div
        style={{
          marginTop: 48,
          fontSize: 50,
          fontWeight: 800,
          color: '#111827',
          lineHeight: 1.2,
          maxWidth: 1000,
        }}
      >
        Every wrong answer has a reason. Find it. Fix it.
      </div>
      <div
        style={{ marginTop: 28, display: 'flex', fontSize: 28, color: '#0E7490', fontWeight: 700 }}
      >
        Mistake Detective · Review Lab · Full-length Digital SAT mocks
      </div>
    </div>,
    { ...size, fonts: [{ name: 'Inter', data: inter, weight: 800, style: 'normal' }] },
  );
}
