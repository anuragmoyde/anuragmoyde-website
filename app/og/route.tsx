import { ImageResponse } from 'next/og'
import { SITE } from '@/site.config'

export const runtime = 'edge'

export async function GET() {
  const font = await fetch(
    new URL('https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMa1ZL7VxLatSg.woff2'),
  ).then((r) => r.arrayBuffer())

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0EA5E9 0%, #22C55E 100%)',
        }}
      >
        <div
          style={{
            fontFamily: 'Inter',
            fontSize: 64,
            color: 'white',
            lineHeight: 1.2,
            padding: 60,
            width: '100%',
          }}
        >
          <div style={{ opacity: 0.9, fontSize: 28 }}>Product, AI & Social Impact</div>
          <div style={{ fontWeight: 800 }}>{SITE.name}</div>
          <div style={{ opacity: 0.9, fontSize: 28 }}>{SITE.description}</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: 'Inter',
          data: font,
          style: 'normal',
          weight: 700,
        },
      ],
    },
  )
} 