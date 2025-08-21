import { SITE } from '@/site.config'

export function buildTitle(title?: string) {
  return title ? `${title} — ${SITE.name}` : SITE.title
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.name,
    url: SITE.url,
    email: SITE.email,
    telephone: SITE.phone,
    address: {
      '@type': 'PostalAddress',
      addressCountry: SITE.location,
    },
    sameAs: [SITE.socials.linkedin, SITE.socials.github, SITE.socials.x].filter(Boolean),
  }
}

export function projectJsonLd({ name, description, url }: { name: string; description?: string; url?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name,
    description,
    url: url ?? SITE.url,
  }
}

export function orgJsonLd({ name, url }: { name: string; url?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    url: url ?? SITE.url,
  }
} 