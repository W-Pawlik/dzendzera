import { cn } from '@/lib/utils/cn'

type FocusPointProps = { className?: string; label?: string }

export function FocusPoint({ className, label }: FocusPointProps) {
  return (
    <span
      aria-label={label}
      className={cn('inline-block size-2 rounded-full bg-accent', className)}
    />
  )
}
