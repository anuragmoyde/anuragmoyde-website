import Image from 'next/image'
import { experiences } from '@/data/experience'
import { SectionHeader } from '@/components/section-header'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
export const metadata = {
  title: 'Experience',
  description: 'Consulting, tech strategy, AI/automation, and social impact roles.',
}

export default function ExperiencePage() {
  const tags = Array.from(new Set(experiences.flatMap((e) => e.tags)))
  const sorted = [...experiences].sort((a, b) => (a.start < b.start ? 1 : -1))

  return (
    <div className="space-y-8">
      <SectionHeader title="Experience" />
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <Badge key={t} variant="outline">
            {t}
          </Badge>
        ))}
      </div>
      <div className="grid gap-4">
        {sorted.map((e) => (
          <Card key={e.org} id={e.org.toLowerCase().replace(/\s+/g, '-')}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">
                  {e.org} — <span className="font-normal text-muted-foreground">{e.role}</span>
                </CardTitle>
                <Image
                  src={`/${e.org?.split('|')[0]?.trim().toLowerCase().replace(/\s+/g, '')}.jpg`}
                  alt={e.org?.split('|')[0]?.trim() ?? 'Organization logo'}
                  width={60}
                  height={60}
                  className="object-contain opacity-80 hover:opacity-100 transition-opacity"
                />
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <div className="mb-2">
                {e.start} – {e.end} {e.location ? `• ${e.location}` : ''}
              </div>
              <ul className="list-inside list-disc space-y-1">
                {e.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
              {e.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {e.tags.map((t) => (
                    <Badge key={t} variant="outline">
                      {t}
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}