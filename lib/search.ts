import { experiences } from '@/data/experience'
import { projects } from '@/data/projects'
import { leadership } from '@/data/leadership'
import { awards } from '@/data/awards'
import type { SearchItem } from '@/types'
import { slugify } from '@/lib/utils'

export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = []
  for (const e of experiences) {
    items.push({
      type: 'Experience',
      title: `${e.org} — ${e.role}`,
      subtitle: `${e.start} – ${e.end}`,
      href: `/experience#${slugify(e.org)}`,
      tags: e.tags,
    })
  }
  for (const p of projects) {
    items.push({
      type: 'Project',
      title: p.name,
      subtitle: p.summary,
      href: `/projects#${slugify(p.name)}`,
      tags: p.tags,
    })
  }
  for (const l of leadership) {
    items.push({
      type: 'Leadership',
      title: l.title,
      subtitle: l.highlights,
      href: `/leadership#${slugify(l.title)}`,
    })
  }
  for (const a of awards) {
    items.push({
      type: 'Award',
      title: a.title,
      subtitle: a.highlights,
      href: `/awards#${slugify(a.title)}`,
    })
  }
  return items
} 