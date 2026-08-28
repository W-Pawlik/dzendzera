import { cn } from '@/lib/utils/cn'
type SectionLabelProps = {
  children: string
  tone?: 'default' | 'invert'
  /** `vertical` rotates the label to run up the left margin. */
  orientation?: 'horizontal' | 'vertical'
  className?: string
}

/** The mono eyebrow above a section headline. */
export function SectionLabel({
  children,
  tone = 'default',
  orientation = 'horizontal',
  className,
}: SectionLabelProps) {
  return (
    <p
      className={cn(
        'font-mono text-section-label uppercase',
        tone === 'invert' ? 'text-content-invert-tertiary' : 'text-content-tertiary',
        orientation === 'vertical' && 'rotate-180 [writing-mode:vertical-rl]',
        className,
      )}
    >
      {children}
    </p>
  )
}
