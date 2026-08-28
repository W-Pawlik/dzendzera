import { ParallaxScrolling } from '@/components/ui/parallax-scrolling'
import type { ParallaxLayerImages } from '@/data/portfolio'
import type { Dictionary } from '@/i18n/dictionaries'

type AfterNoiseProps = {
  copy: Dictionary['home']['transition']
  layers: ParallaxLayerImages
  alt: string
}

/** Server-owned section shell; only the scroll choreography hydrates on the client. */
export function AfterNoise({ copy, layers, alt }: AfterNoiseProps) {
  return <ParallaxScrolling layers={layers} alt={alt} statement={copy.statement} />
}
