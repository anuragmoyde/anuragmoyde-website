import Link from 'next/link'
import { cn, slugify } from '@/lib/utils'
import { LinkIcon } from 'lucide-react'

export function SectionHeader({ title, className }: { title: string; className?: string }) {
  const id = slugify(title)
  return (
    <div id={id} className={cn('group flex items-center justify-between', className)}>
      <h2 className="text-xl font-semibold">{title}</h2>
      <Link className="opacity-0 transition group-hover:opacity-100" href={`#${id}`} aria-label="Copy section link">
        <LinkIcon className="h-4 w-4" />
      </Link>
    </div>
  )
} 