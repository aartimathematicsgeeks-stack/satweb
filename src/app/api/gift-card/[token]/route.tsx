import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { connection } from 'next/server';
import { giftLengthLabel, giftThemeStyle } from '@/shared/billing/gift';
import { brand } from '@/lib/config';
import { c } from '@/server/container';
import { GIFT_CARD_SIZE, giftCardKey, verifyGiftCard } from '@/server/email/gift-card-image';

const fontsDir = join(process.cwd(), 'src/server/email/fonts');
const fonts = Promise.all([
  readFile(join(fontsDir, 'Nunito-Bold.ttf')),
  readFile(join(fontsDir, 'Nunito-ExtraBold.ttf')),
]);

/** Twice the card's size on the gift page (sharp on high-density screens). */
const S = 2;

/**
 * The gift card as a picture, for gift emails: an image keeps the card's exact shape at any
 * width (tables can't). The token is signed (gift-card-image.ts), so it only draws real gifts.
 * Same design as src/features/gifts/gift-card.tsx.
 */
export async function GET(_req: Request, ctx: { params: Promise<{ token: string }> }) {
  await connection();
  const { token } = await ctx.params;
  const card = verifyGiftCard(token, giftCardKey(c().config.env));
  if (!card) return new Response('Not found', { status: 404 });
  const t = giftThemeStyle(card.theme);
  const [bold, extraBold] = await fonts;
  const W = GIFT_CARD_SIZE.width * S;
  const H = GIFT_CARD_SIZE.height * S;
  // One line each, cut short with "…" like the card on the website (about 22 characters fit).
  const fit = (v: string, max = 22) => (v.length > max ? `${v.slice(0, max - 1).trimEnd()}…` : v);
  const line = { display: 'flex' as const, whiteSpace: 'nowrap' as const };
  const ribbon = { position: 'absolute' as const, background: t.ribbon, opacity: 0.94 };

  return new ImageResponse(
    <div
      style={{
        width: W,
        height: H,
        display: 'flex',
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 26 * S,
        backgroundImage: `linear-gradient(135deg, ${t.from} 0%, ${t.to} 100%)`,
        color: t.ink,
        fontFamily: 'Nunito',
      }}
    >
      {/* soft light and dots */}
      <div
        style={{
          position: 'absolute',
          left: -0.25 * W,
          top: -0.45 * H,
          width: 0.85 * W,
          height: 1.25 * H,
          borderRadius: 9999,
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0) 68%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: W,
          height: H,
          opacity: 0.13,
          backgroundImage: `radial-gradient(circle, ${t.ink} 1.2px, transparent 1.6px)`,
          backgroundSize: `${18 * S}px ${18 * S}px`,
        }}
      />
      {/* ribbon */}
      <div style={{ ...ribbon, top: 0, bottom: 0, right: 0.22 * W, width: 0.09 * W }} />
      <div style={{ ...ribbon, left: 0, right: 0, top: 0.58 * H, height: 0.13 * H }} />
      <div
        style={{
          position: 'absolute',
          left: 0.735 * W - 26 * S,
          top: 0.645 * H - 26 * S,
          width: 52 * S,
          height: 52 * S,
          fontSize: 44 * S,
          lineHeight: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        🎀
      </div>
      <svg
        width={18 * S}
        height={18 * S}
        viewBox="0 0 24 24"
        style={{ position: 'absolute', top: 0.1 * H, right: 0.065 * W }}
      >
        <path
          d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z"
          fill={t.ink}
        />
      </svg>
      {/* words */}
      <div
        style={{
          position: 'absolute',
          left: 22 * S,
          top: 22 * S,
          right: 0.34 * W,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            fontSize: 11 * S,
            fontWeight: 800,
            letterSpacing: 2.4 * S,
            textTransform: 'uppercase',
            opacity: 0.85,
          }}
        >{`${brand.productName} gift`}</div>
        <div
          style={{ fontSize: 30 * S, fontWeight: 800, letterSpacing: -0.5 * S, lineHeight: 1.2 }}
        >
          {card.planName}
        </div>
        <div
          style={{ fontSize: 15 * S, fontWeight: 700, opacity: 0.92 }}
        >{`${giftLengthLabel(card.months)} of SAT prep`}</div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 22 * S,
          bottom: 16 * S,
          fontSize: 34 * S,
          lineHeight: 1,
          display: 'flex',
        }}
      >
        {t.emoji}
      </div>
      <div
        style={{
          position: 'absolute',
          right: 0.34 * W,
          bottom: 18 * S,
          left: 80 * S,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          fontSize: 14 * S,
          lineHeight: 1.35,
        }}
      >
        {card.to ? (
          <div style={{ ...line, fontWeight: 800 }}>{`For ${fit(card.to, 18)}`}</div>
        ) : null}
        {card.from ? (
          <div
            style={{ fontWeight: 700, opacity: 0.88, display: 'flex' }}
          >{`From ${fit(card.from, 17)}`}</div>
        ) : null}
      </div>
    </div>,
    {
      width: W,
      height: H,
      emoji: 'twemoji',
      fonts: [
        { name: 'Nunito', data: bold, weight: 700, style: 'normal' },
        { name: 'Nunito', data: extraBold, weight: 800, style: 'normal' },
      ],
      headers: {
        // The token fixes the picture: cache it for good.
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    },
  );
}
