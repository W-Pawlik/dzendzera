import { cn } from '@/lib/utils/cn'

export type LineIconName =
  'sport' | 'motorsport' | 'arrow-right' | 'arrow-down' | 'arrow-up-right' | 'close' | 'menu'

type LineIconProps = {
  name: LineIconName
  className?: string
}

/** The shared 16px line language for semantic marks and CTA arrows. */
export function LineIcon({ name, className }: LineIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn('size-4 shrink-0', className)}
      fill="none"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <LineIconPath name={name} />
    </svg>
  )
}

function LineIconPath({ name }: { name: LineIconName }) {
  const strokeProps = {
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 1.25,
  }

  if (name === 'sport') {
    return (
      <>
        <circle cx="8" cy="8" r="5.2" {...strokeProps} />
        <path d="m8 5.2 2.2 1.6-.85 2.65h-2.7L5.8 6.8 8 5.2Z" {...strokeProps} />
        <path
          d="m5.8 6.8-2.35-.45M10.2 6.8l2.35-.45M9.35 9.45l1.25 2.15M6.65 9.45 5.4 11.6"
          {...strokeProps}
        />
      </>
    )
  }

  if (name === 'motorsport') {
    return (
      <>
        <path d="M2.1 10.65h1.45l1.2-2.9h6.5l1.45 2.9h1.2" {...strokeProps} />
        <path d="m4.75 7.75 1.5-2.25h3.5l1.5 2.25M2.1 10.65h11.8" {...strokeProps} />
        <circle cx="5.25" cy="11.15" r="1.15" {...strokeProps} />
        <circle cx="10.75" cy="11.15" r="1.15" {...strokeProps} />
      </>
    )
  }

  if (name === 'arrow-down') {
    return (
      <path
        d="M3 8.25h9.5M8.75 4.5l3.75 3.75-3.75 3.75"
        {...strokeProps}
        transform="rotate(90 8 8)"
      />
    )
  }

  if (name === 'arrow-up-right') {
    return <path d="M3.25 12.75 12.5 3.5M6.75 3.5h5.75v5.75" {...strokeProps} />
  }

  if (name === 'close') {
    return <path d="m4 4 8 8M12 4l-8 8" {...strokeProps} />
  }

  if (name === 'menu') {
    return <path d="M2.5 5.25h11M2.5 8h11M2.5 10.75h11" {...strokeProps} />
  }

  return <path d="M2.5 8h10.25M9.25 4.5 12.75 8l-3.5 3.5" {...strokeProps} />
}
