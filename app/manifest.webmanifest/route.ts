import { SITE } from '@/site.config'

export async function GET() {
  const body = {
    name: SITE.title,
    short_name: SITE.name,
    start_url: '/',
    display: 'standalone',
    background_color: '#0B1120',
    theme_color: '#0EA5E9',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any maskable',
      },
    ],
  }
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/manifest+json' } })
} 