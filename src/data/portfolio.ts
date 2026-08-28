/**
 * Photographer-owned images imported from the local delivery folder. The original
 * full-resolution files stay outside the repository.
 */
export type PortfolioImage = {
  id: string
  src: string
  width: number
  height: number
  category: 'sport' | 'motorsport' | 'wildlife' | 'portrait'
  altKey: ImageAltKey
  focalPoint?: string
}

export type ParallaxLayerImages = readonly [PortfolioImage, PortfolioImage, PortfolioImage]

export type ImageAltKey =
  | 'heroSportAlt'
  | 'heroMotorsportAlt'
  | 'heroWildlifeAlt'
  | 'performanceWideAlt'
  | 'performanceActionAlt'
  | 'performanceDetailAlt'
  | 'performanceCrowdAlt'
  | 'motorsportWideAlt'
  | 'motorsportDetailAlt'
  | 'performanceTeamAlt'
  | 'performanceFinishAlt'
  | 'performanceKickAlt'
  | 'performanceDuelAlt'
  | 'wildlifeEnvironmentAlt'
  | 'wildlifeParallaxAlt'
  | 'wildlifeDetailAlt'
  | 'wildlifeFlightAlt'
  | 'wildlifeForestAlt'
  | 'wildlifeStillnessAlt'
  | 'wildlifeSpaceAlt'
  | 'wildlifePigAlt'
  | 'wildlifePigDetailAlt'
  | 'wildlifeDuckAlt'
  | 'wildlifeHawkAlt'
  | 'aboutAlt'

export const PORTFOLIO_IMAGES = {
  hero: [
    {
      id: 'hero-sport',
      src: '/images/sport/actual-sport-04.jpg',
      width: 1170,
      height: 1463,
      category: 'sport',
      altKey: 'heroSportAlt',
      focalPoint: '65% 46%',
    },
    {
      id: 'hero-motorsport',
      src: '/images/sport/actual-sport-02.jpg',
      width: 1170,
      height: 1462,
      category: 'sport',
      altKey: 'heroMotorsportAlt',
      focalPoint: '58% 50%',
    },
    {
      id: 'hero-wildlife',
      src: '/images/wildlife/actual-wildlife-14.jpg',
      width: 1170,
      height: 1560,
      category: 'wildlife',
      altKey: 'heroWildlifeAlt',
      focalPoint: '52% 42%',
    },
  ] satisfies readonly PortfolioImage[],
  performance: [
    {
      id: 'performance-wide',
      src: '/images/sport/actual-sport-01.jpg',
      width: 1170,
      height: 1462,
      category: 'sport',
      altKey: 'performanceWideAlt',
    },
    {
      id: 'performance-action',
      src: '/images/sport/actual-sport-04.jpg',
      width: 1170,
      height: 1463,
      category: 'sport',
      altKey: 'performanceActionAlt',
    },
    {
      id: 'performance-detail',
      src: '/images/sport/actual-sport-02.jpg',
      width: 1170,
      height: 1462,
      category: 'sport',
      altKey: 'performanceDetailAlt',
    },
    {
      id: 'performance-crowd',
      src: '/images/sport/actual-sport-03.jpg',
      width: 1170,
      height: 1462,
      category: 'sport',
      altKey: 'performanceCrowdAlt',
    },
    {
      id: 'motorsport-wide',
      src: '/images/sport/actual-sport-05.jpg',
      width: 1170,
      height: 1463,
      category: 'sport',
      altKey: 'motorsportWideAlt',
    },
    {
      id: 'motorsport-detail',
      src: '/images/sport/actual-sport-06.jpg',
      width: 1170,
      height: 1463,
      category: 'sport',
      altKey: 'motorsportDetailAlt',
    },
    {
      id: 'performance-team',
      src: '/images/sport/actual-sport-07.jpg',
      width: 1170,
      height: 1462,
      category: 'sport',
      altKey: 'performanceTeamAlt',
    },
    {
      id: 'performance-finish',
      src: '/images/sport/actual-sport-08.jpg',
      width: 1170,
      height: 1463,
      category: 'sport',
      altKey: 'performanceFinishAlt',
    },
    {
      id: 'performance-kick',
      src: '/images/sport/actual-sport-09.jpg',
      width: 1000,
      height: 1250,
      category: 'sport',
      altKey: 'performanceKickAlt',
    },
    {
      id: 'performance-duel',
      src: '/images/sport/actual-sport-10.jpg',
      width: 1000,
      height: 1250,
      category: 'sport',
      altKey: 'performanceDuelAlt',
    },
  ] satisfies readonly PortfolioImage[],
  wildlife: [
    {
      id: 'wildlife-environment',
      src: '/images/wildlife/actual-wildlife-14.jpg',
      width: 1170,
      height: 1560,
      category: 'wildlife',
      altKey: 'wildlifeEnvironmentAlt',
    },
    {
      id: 'wildlife-detail',
      src: '/images/wildlife/actual-wildlife-05.jpg',
      width: 1170,
      height: 1560,
      category: 'wildlife',
      altKey: 'wildlifeDetailAlt',
    },
    {
      id: 'wildlife-flight',
      src: '/images/wildlife/actual-wildlife-08.jpg',
      width: 1206,
      height: 1197,
      category: 'wildlife',
      altKey: 'wildlifeFlightAlt',
    },
    {
      id: 'wildlife-forest',
      src: '/images/wildlife/actual-wildlife-09.jpg',
      width: 1170,
      height: 1560,
      category: 'wildlife',
      altKey: 'wildlifeForestAlt',
    },
    {
      id: 'wildlife-stillness',
      src: '/images/wildlife/actual-wildlife-06.jpg',
      width: 1206,
      height: 1206,
      category: 'wildlife',
      altKey: 'wildlifeStillnessAlt',
    },
    {
      id: 'wildlife-space',
      src: '/images/wildlife/actual-wildlife-04.jpg',
      width: 997,
      height: 1330,
      category: 'wildlife',
      altKey: 'wildlifeSpaceAlt',
    },
    {
      id: 'wildlife-pig',
      src: '/images/wildlife/actual-wildlife-02.jpg',
      width: 1000,
      height: 1250,
      category: 'wildlife',
      altKey: 'wildlifePigAlt',
    },
    {
      id: 'wildlife-pig-detail',
      src: '/images/wildlife/actual-wildlife-03.jpg',
      width: 1000,
      height: 1250,
      category: 'wildlife',
      altKey: 'wildlifePigDetailAlt',
    },
    {
      id: 'wildlife-duck',
      src: '/images/wildlife/actual-wildlife-07.jpg',
      width: 1000,
      height: 1333,
      category: 'wildlife',
      altKey: 'wildlifeDuckAlt',
    },
    {
      id: 'wildlife-hawk',
      src: '/images/wildlife/actual-wildlife-10.jpg',
      width: 1000,
      height: 1333,
      category: 'wildlife',
      altKey: 'wildlifeHawkAlt',
    },
  ] satisfies readonly PortfolioImage[],
  transition: [
    {
      id: 'transition-parallax-background',
      src: '/images/transition/wildlfie_parallax_change.webp',
      width: 2000,
      height: 1906,
      category: 'wildlife',
      altKey: 'wildlifeParallaxAlt',
    },
    {
      id: 'transition-parallax-mountain',
      src: '/images/transition/transition-parallax-mountain.webp',
      width: 2000,
      height: 1906,
      category: 'wildlife',
      altKey: 'wildlifeParallaxAlt',
    },
    {
      id: 'transition-parallax-person',
      src: '/images/transition/transition-parallax-person.webp',
      width: 2000,
      height: 1906,
      category: 'wildlife',
      altKey: 'wildlifeParallaxAlt',
    },
  ] satisfies ParallaxLayerImages,
  about: {
    id: 'about-field-frame',
    src: '/images/wildlife/actual-wildlife-01.jpg',
    width: 1170,
    height: 1463,
    category: 'wildlife',
    altKey: 'aboutAlt',
  } satisfies PortfolioImage,
} as const

export const STORY_IMAGES = [
  PORTFOLIO_IMAGES.performance[0],
  PORTFOLIO_IMAGES.performance[2],
  PORTFOLIO_IMAGES.performance[4],
  PORTFOLIO_IMAGES.wildlife[0],
] as const
