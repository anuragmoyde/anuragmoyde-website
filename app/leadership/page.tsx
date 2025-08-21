import { leadership } from '@/data/leadership'
import { SectionHeader } from '@/components/section-header'
import { Card, CardContent } from '@/components/ui/card'

export const metadata = {
  title: 'Leadership',
  description: 'Selected leadership roles at Ashoka University and beyond.',
}

export default function LeadershipPage() {
  return (
    <div className="space-y-8">
      <SectionHeader title="Leadership" />
      <div className="grid gap-4">
        {leadership
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
          .map((l) => (
            <Card key={l.title} id={l.title.toLowerCase().replace(/\s+/g, '-') }>
              <CardContent className="p-6 text-sm text-muted-foreground">
                <div className="mb-1 text-base font-medium text-foreground">{l.title}</div>
                <p>{l.highlights}</p>
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  )
} 