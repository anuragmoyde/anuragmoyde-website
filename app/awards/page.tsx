import { awards } from '@/data/awards'
import { SectionHeader } from '@/components/section-header'
import { Card, CardContent } from '@/components/ui/card'

export const metadata = {
  title: 'Awards',
  description: 'Awards and recognitions.',
}

export default function AwardsPage() {
  return (
    <div className="space-y-8">
      <SectionHeader title="Awards" />
      <div className="grid gap-4">
        {awards
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
          .map((a) => (
            <Card key={a.title} id={a.title.toLowerCase().replace(/\s+/g, '-') }>
              <CardContent className="p-6 text-sm text-muted-foreground">
                <div className="mb-1 text-base font-medium text-foreground">{a.title}</div>
                {a.highlights && <p>{a.highlights}</p>}
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  )
} 