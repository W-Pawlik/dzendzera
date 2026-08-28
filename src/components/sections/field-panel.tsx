import { ButtonLink, CtaArrow } from '@/components/ui/button'
import { FocusPoint } from '@/components/ui/focus-point'
import { ImageFrame } from '@/components/ui/image-frame'
import type { PortfolioImage } from '@/data/portfolio'

export type FieldPanelProps = {
  name: string
  descriptor: string
  body: string
  cta: string
  steps: readonly string[]
  image: PortfolioImage
  target: string
  alt: string
}

export function FieldPanel({
  name,
  descriptor,
  body,
  cta,
  steps,
  image,
  target,
  alt,
}: FieldPanelProps) {
  return (
    <article className="group">
      <ImageFrame
        image={image}
        alt={alt}
        sizes="(min-width: 64rem) 34vw, 92vw"
        className="aspect-[4/5]"
      />
      <div className="mt-5 flex items-start justify-between gap-4 border-t border-line pt-4">
        <div>
          <div className="flex items-center gap-3">
            <FocusPoint className="opacity-0 transition-opacity duration-[var(--duration-fast)] group-focus-within:opacity-100 group-hover:opacity-100" />
            <h2 className="font-display text-display-project">{name}</h2>
          </div>
          <p className="mt-2 font-mono text-meta text-content-tertiary uppercase">{descriptor}</p>
          <p className="mt-5 max-w-measure text-body text-content-secondary">{body}</p>
          <ul className="mt-7 space-y-3 border-l border-line pl-4 font-mono text-meta text-content-tertiary uppercase">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
      </div>
      <ButtonLink href={`#${target}`} variant="quiet" className="mt-5">
        {cta} <CtaArrow />
      </ButtonLink>
    </article>
  )
}
