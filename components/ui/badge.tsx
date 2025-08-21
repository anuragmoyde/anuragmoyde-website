import * as React from 'react'
import { cn } from '@/lib/utils'

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: 'default' | 'secondary' | 'outline'
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const styles =
    variant === 'secondary'
      ? 'bg-secondary text-white'
      : variant === 'outline'
      ? 'border'
      : 'bg-muted text-foreground'
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-xl px-2.5 py-0.5 text-xs font-medium',
        styles,
        className,
      )}
      {...props}
    />
  )
} 