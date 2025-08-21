'use client'

import * as React from 'react'
import { Command } from 'cmdk'
import { buildSearchIndex } from '@/lib/search'
import { useRouter } from 'next/navigation'

export function CommandPalette() {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState('')
  const router = useRouter()

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const items = React.useMemo(() => {
    const list = buildSearchIndex()
    if (!query) return list
    const q = query.toLowerCase()
    return list.filter((i) =>
      [i.title, i.subtitle, ...(i.tags ?? [])].some((t) => t?.toLowerCase().includes(q)),
    )
  }, [query])

  return (
    <Command.Dialog open={open} onOpenChange={setOpen} label="Global Search">
      <Command.Input
        autoFocus
        placeholder="Search experience, projects, leadership, awards..."
        value={query}
        onValueChange={setQuery}
      />
      <Command.List>
        <Command.Empty>No results.</Command.Empty>
        <Command.Group heading="Results">
          {items.map((i) => (
            <Command.Item
              key={`${i.type}-${i.href}`}
              onSelect={() => {
                setOpen(false)
                router.push(i.href)
              }}
            >
              <span className="mr-2 rounded border px-1.5 py-0.5 text-[10px]">{i.type}</span>
              <span className="font-medium">{i.title}</span>
            </Command.Item>
          ))}
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  )
} 