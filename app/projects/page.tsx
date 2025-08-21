import { projects } from '@/data/projects'
import { SectionHeader } from '@/components/section-header'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { JsonLd } from '@/lib/jsonld'
import { projectJsonLd } from '@/lib/seo'

export const metadata = {
  title: 'Projects',
  description: 'Signature projects across product, AI, and social impact.',
}

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <SectionHeader title="Projects" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Card key={p.name} id={p.name.toLowerCase().replace(/\s+/g, '-') }>
            <CardHeader>
              <CardTitle className="text-base">
                {(p as any).url ? (
                  <a href={(p as any).url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {p.name}
                  </a>
                ) : (
                  p.name
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <JsonLd data={projectJsonLd({ name: p.name, description: p.summary })} />
              <div className="mb-2 font-medium text-foreground">{p.summary}</div>
              <ul className="list-inside list-disc space-y-1">
                {p.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Badge key={t} variant="outline">
                    {t}
                  </Badge>
                ))}
                {p.status && <Badge>{p.status}</Badge>}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}