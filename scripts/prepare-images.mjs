import { readFile, readdir, writeFile } from 'node:fs/promises'
import { extname, join, sep } from 'node:path'

import sharp from 'sharp'

/**
 * One-shot asset preparation. Run manually, never in CI:
 *
 *     pnpm images:prepare
 *
 * It does two things:
 *
 * 1. Re-encodes every photograph in `public/images/` (including its category folders) to the largest size the layout can
 *    actually display, using mozjpeg. Source files usually arrive 2-4x larger than
 *    needed, and the bigger the input the longer the first (cold) optimisation of each
 *    variant takes in production.
 * 2. Regenerates `src/lib/images/blur.ts` — a 16px-wide base64 preview per image, used as
 *    a `placeholder="blur"`. Static string paths (as opposed to static imports) do not
 *    get one automatically, and that missing placeholder is most of what "the images load
 *    slowly" actually feels like.
 *
 * Re-encoding is lossy. Running this twice compresses already-compressed files, so the
 * script refuses to write when the result is not meaningfully smaller. Feed it originals.
 *
 * See .agents/decisions/0008-sharp-for-asset-preparation.md
 */

const IMAGES_DIR = 'public/images'
const BLUR_MODULE = 'src/lib/images/blur.ts'

/** A rewrite has to save at least this much to be worth the quality loss. */
const MIN_SAVING = 0.1

/**
 * Max width per image, derived from the widest CSS box each one can occupy, doubled for
 * high-density screens and then capped where the extra detail stops being visible.
 *
 * Sizes that usually fit a business-card site:
 *   hero, full-bleed media          1600-2048
 *   half-shell / eight columns      1400
 *   portrait crops, five columns    1000
 *   square thumbnails               900
 */
const TARGETS = {
  'actual-sport-01': { width: 1400, quality: 82 },
  'actual-sport-02': { width: 1000, quality: 82 },
  'actual-sport-03': { width: 1000, quality: 82 },
  'actual-sport-04': { width: 1000, quality: 82 },
  'actual-sport-05': { width: 1000, quality: 82 },
  'actual-sport-06': { width: 1000, quality: 82 },
  'actual-sport-07': { width: 1000, quality: 82 },
  'actual-sport-08': { width: 1000, quality: 82 },
  'actual-sport-09': { width: 1000, quality: 82 },
  'actual-sport-10': { width: 1000, quality: 82 },
  'actual-wildlife-01': { width: 1000, quality: 82 },
  'actual-wildlife-02': { width: 1000, quality: 82 },
  'actual-wildlife-03': { width: 1000, quality: 82 },
  'actual-wildlife-04': { width: 1000, quality: 82 },
  'actual-wildlife-05': { width: 1000, quality: 82 },
  'actual-wildlife-06': { width: 1000, quality: 82 },
  'actual-wildlife-07': { width: 1000, quality: 82 },
  'actual-wildlife-08': { width: 1000, quality: 82 },
  'actual-wildlife-09': { width: 1000, quality: 82 },
  'actual-wildlife-10': { width: 1000, quality: 82 },
  'actual-wildlife-11': { width: 1000, quality: 82 },
  'actual-wildlife-12': { width: 1000, quality: 82 },
  'actual-wildlife-13': { width: 1000, quality: 82 },
  'actual-wildlife-14': { width: 1000, quality: 82 },
}

const kb = (bytes) => `${Math.round(bytes / 1024)}kB`

async function encode(inputPath, { width, quality }) {
  const input = await readFile(inputPath)
  const image = sharp(input)
  const meta = await image.metadata()

  const output = await image
    .resize({ width: Math.min(width, meta.width ?? width), withoutEnlargement: true })
    .jpeg({ quality, mozjpeg: true, progressive: true })
    .toBuffer()

  return { input, output }
}

async function blurDataUrl(inputPath) {
  const preview = await sharp(await readFile(inputPath))
    .resize({ width: 16 })
    .jpeg({ quality: 40 })
    .toBuffer()

  return `data:image/jpeg;base64,${preview.toString('base64')}`
}

async function collectJpegs(directory, prefix = '') {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    const relativePath = join(prefix, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await collectJpegs(join(directory, entry.name), relativePath)))
    } else if (entry.isFile() && extname(entry.name).toLowerCase() === '.jpg') {
      files.push(relativePath)
    }
  }

  return files
}

async function main() {
  const files = (await collectJpegs(IMAGES_DIR)).sort()

  if (files.length === 0) {
    console.warn(`No JPEGs in ${IMAGES_DIR} — nothing to do.`)
    return
  }

  const blur = {}
  let before = 0
  let after = 0

  for (const file of files) {
    const path = join(IMAGES_DIR, file)
    const name = file
      .split(sep)
      .at(-1)
      .replace(/\.jpe?g$/i, '')
    const target = TARGETS[name]

    if (!target) {
      console.warn(`skip  ${file} — no entry in TARGETS`)
      continue
    }

    const { input, output } = await encode(path, target)
    before += input.byteLength

    if (output.byteLength < input.byteLength * (1 - MIN_SAVING)) {
      await writeFile(path, output)
      after += output.byteLength
      console.log(`write ${file}  ${kb(input.byteLength)} -> ${kb(output.byteLength)}`)
    } else {
      after += input.byteLength
      console.log(`keep  ${file}  ${kb(input.byteLength)} (already close to target)`)
    }

    blur[`/images/${file.split(sep).join('/')}`] = await blurDataUrl(path)
  }

  await writeFile(BLUR_MODULE, blurModule(blur))

  console.log(`\ntotal ${kb(before)} -> ${kb(after)}`)
  console.log(`wrote ${BLUR_MODULE} with ${Object.keys(blur).length} previews`)
}

function blurModule(blur) {
  const entries = Object.entries(blur)
    .map(([path, data]) => `  '${path}':\n    '${data}',`)
    .join('\n')

  return `/**
 * GENERATED by scripts/prepare-images.mjs — do not edit by hand.
 *
 * A 16px-wide preview per photograph, inlined as base64 and used as next/image's
 * \`placeholder="blur"\`. Static string paths (as opposed to static imports) do not get a
 * blur placeholder automatically, so it is precomputed here.
 */
const BLUR_DATA: Record<string, string> = {
${entries}
}

/**
 * Spread onto a next/image: \`<Image {...blurProps(src)} ... />\`.
 * Returns nothing for an unknown path, so a missing preview degrades to no placeholder
 * rather than to a build error.
 */
export function blurProps(src: string): { placeholder: 'blur'; blurDataURL: string } | object {
  const blurDataURL = BLUR_DATA[src]
  return blurDataURL ? { placeholder: 'blur', blurDataURL } : {}
}
`
}

await main()
