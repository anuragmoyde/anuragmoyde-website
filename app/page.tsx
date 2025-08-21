'use client'

import Link from 'next/link'
import Image from 'next/image'
import { SITE } from '@/site.config'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { experiences } from '@/data/experience'
import { projects } from '@/data/projects'
import { JsonLd } from '@/lib/jsonld'
import { personJsonLd } from '@/lib/seo'
import { CopyToClipboard } from '@/components/copy-to-clipboard'
import { MotionWrapper, MotionImage } from '@/components/motion-wrapper'

const chips = ['AI/ML', 'Product', 'Consulting', 'Social Impact', 'Startups']

const stats = [
  { label: 'AI agents and workflows built and sold for profit (Freelance)', value: '5+' },
  { label: 'Consulting projects onboarded and led (180DC)', value: '10+' },
  { label: 'Startups engaged and mapped to opportunities/pivots (StartupIndia)', value: '2500+' },
  { label: 'Schools benefited from vocational schools strategy framework (BCG)', value: '10,000+' },
  { label: "Dean's List for consistent academic excellence (Ashoka)", value: 'x2' },
]

export default function HomePage() {
  const recentRoles = experiences.slice(0, 4)
  const signatureProjects = projects.slice(0, 3)

  return (
    <>
      <JsonLd data={personJsonLd()} />
      <div className="space-y-12">
        {/* Hero Section */}
        <section className="grid items-center gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <MotionWrapper className="space-y-5" delay={0.2}>
            <div className="text-sm text-muted-foreground">India • Age 21</div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Hi, I’m Anurag. I work best at the intersection of technology, strategy, and impact.
            </h1>
            <p className="text-muted-foreground">
              CS & Entrepreneurship student at Ashoka (2026) with experience across
              tech strategy, consulting, AI and social impact.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/experience">Explore Experience</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {chips.map((c) => (
                <Badge key={c} variant="outline">
                  {c}
                </Badge>
              ))}
            </div>
          </MotionWrapper>

          {/* Sidebar Card */}
          <MotionWrapper className="rounded-2xl border p-6" delay={0.4}>
            <div className="flex items-center gap-4 mb-4">
              <MotionImage className="block">
                <Image
                  src="/profile.jpeg"
                  alt="Anurag Moyde"
                  width={150}
                  height={150}
                  className="rounded-full object-cover border-2 border-border"
                  priority
                />
              </MotionImage>
              <div className="space-y-2">
                <div className="text-xl font-semibold">{SITE.name}</div>
                <div className="text-muted-foreground text-sm">
                  Computer Science & Entrepreneurship @ Ashoka University | Product,
                  AI & Social Impact
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-2 text-sm">
              <div className="flex items-center gap-2">
                <a className="hover:text-foreground" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
                <CopyToClipboard value={SITE.email} label="Copy email" />
              </div>
              <div className="flex items-center gap-2">
                <a className="hover:text-foreground" href={`tel:${SITE.phone}`}>
                  {SITE.phone}
                </a>
                <CopyToClipboard value={SITE.phone} label="Copy phone" />
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <Button asChild size="sm">
                <Link href="/resume">View Resume</Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link href="/contact">Contact</Link>
              </Button>
            </div>
          </MotionWrapper>
        </section>

        {/* Recent Roles */}
        <MotionWrapper delay={0.6} className="">
          <section className="space-y-4">
            <h2 className="text-xl font-semibold">Current/Recent Roles</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {recentRoles.map((e) => (
                <Card key={e.org}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">
                        {e.org} —{' '}
                        <span className="font-normal text-muted-foreground">{e.role}</span>
                      </CardTitle>
                      <Image
                        src={`/${e.org?.split('|')[0]?.trim().toLowerCase().replace(/\s+/g, '') || 'default'}.jpg`}
                        alt={e.org?.split('|')[0]?.trim() || 'Unknown Org'}
                        width={50}
                        height={50}
                        className="object-contain opacity-80"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    <div className="font-medium text-foreground">
                      {e.org.includes('Dalberg') &&
                        'Water security, funding analysis, and AI-driven survey automation.'}
                      {e.org.includes('Invest India') &&
                        "Scaling India's startup ecosystem through capital and policy initiatives."}
                      {e.org.includes('BCG') &&
                        'EdTech strategy, stakeholder management and operational reforms for state governments.'}
                      {e.org.includes('Swiggy') &&
                        'Product features, cloud optimization, and consumer engagement.'}
                    </div>
                    <div>
                      {e.start} – {e.end}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </MotionWrapper>

        {/* Signature Projects */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Signature Projects</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {signatureProjects.map((p) => (
              <Card key={p.name}>
                <CardHeader>
                  <CardTitle className="text-base">
                    {(p as any) .url? (
                      <a 
                        href={(p as any).url as string} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {p.name}
                      </a>
                    ) : (
                      p.name
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  <div className="font-medium text-foreground">{p.summary}</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Badge key={t} variant="outline">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Quick Stats */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Quick Stats</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stats.map((s) => (
              <Card key={s.label}>
                <CardContent className="p-6">
                  <div className="text-2xl font-bold">{s.value}</div>
                  <div className="text-sm text-muted-foreground">{s.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
