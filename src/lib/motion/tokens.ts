/**
 * Motion tokens — the JS mirror of the easing scale in src/styles/theme.css and
 * the duration scale in src/styles/base.css. Two representations are unavoidable
 * (Tailwind needs CSS custom properties, Motion and GSAP need numbers), so when
 * one changes, change the other. `tokens.test.ts` fails if they drift apart.
 *
 * Nothing else may invent its own curve or its own duration.
 *
 * Reference: .agents/05-animation-system.md
 */

export type Bezier = [number, number, number, number]

/** Seconds — Motion and GSAP both take seconds, CSS takes the `ms` mirror. */
export const DURATION = {
  instant: 0.16,
  fast: 0.2,
  base: 0.36,
  slow: 0.56,
  drawer: 0.48,
  reveal: 0.7,
  hero: 1.2,
} as const

export type DurationToken = keyof typeof DURATION

/** Decisive start, soft settle. Symmetric ease-in-out is deliberately absent. */
export const EASE = {
  outExpo: [0.16, 1, 0.3, 1],
  outQuint: [0.22, 1, 0.36, 1],
  outQuart: [0.4, 0, 0.2, 1],
  inOutQuart: [0.76, 0, 0.24, 1],
} as const satisfies Record<string, Bezier>

export type EaseToken = keyof typeof EASE

/** Delay between siblings in a staggered group. */
export const STAGGER = {
  tight: 0.04,
  base: 0.06,
  loose: 0.09,
} as const

/** Desktop offer-list preview geometry and spring, shared by pointer and focus states. */
export const LIST_PREVIEW = {
  width: 320,
  height: 220,
  cursorGap: 28,
  focusInset: 24,
  spring: { stiffness: 140, damping: 20, mass: 0.5 },
  initialScale: 0.96,
  exitScale: 0.98,
} as const

/** Scroll window for the page's single signature word-lighting sequence. */
export const SCROLL_LIT = {
  start: 'top 78%',
  end: 'bottom 55%',
  stagger: 0.16,
  scrub: 0.22,
} as const

/** Process line values keep the marker understated while steps gain focus in sequence. */
export const PROCESS_TIMELINE = {
  restOpacity: 0.35,
  bodyOffset: '8px',
} as const

/** Six deliberate reading beats: three for each field, with one clean exchange between them. */
export const FIELDS_SEQUENCE = {
  totalSteps: 6,
  performanceSteps: 3,
  wildlifeStart: 4,
  gestureLockMs: 720,
  activationTopRatio: 0.16,
  activationBottomRatio: 0.84,
} as const

/** Layer travel for the immersive Performance -> Wildlife hand-off. */
export const TRANSITION_PARALLAX = {
  backgroundY: [0, 70],
  mountainY: [0, 55],
  statementY: [0, 40],
  personY: [0, 10],
} as const

/** Navbar scroll thresholds filter out trackpad micro-movements. */
export const NAVBAR_SCROLL = {
  scrolledThreshold: 48,
  hideThreshold: 120,
  directionThreshold: 4,
} as const

/**
 * Default viewport contract for scroll reveals: play once, when a third of the
 * element is visible. Reveals must never replay on scroll-up.
 */
export const VIEWPORT = {
  once: true,
  amount: 0.3,
} as const

/** Vertical travel of a reveal, in pixels. Subtle by design — never 100px. */
export const REVEAL_DISTANCE = 28

/** Parallax range, in pixels. The effect should be almost subconscious. */
export const PARALLAX_RANGE = 40
