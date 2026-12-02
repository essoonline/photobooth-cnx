import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { assetPath } from '../data/site';

/**
 * Image slots — real photos live in `public/images/`.
 *
 * Current photos come from the brand's Facebook Page and are stored locally;
 * nothing is hotlinked. Replace a file with the same base name (any supported
 * extension) and rebuild, no code changes needed.
 */
const EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'avif'] as const;

export function publicImage(baseName: string): string | undefined {
  for (const ext of EXTENSIONS) {
    const relative = `images/${baseName}.${ext}`;
    if (existsSync(join(process.cwd(), 'public', relative))) {
      return assetPath(`/${relative}`);
    }
  }
  return undefined;
}

/** Hero photo strip: 3 frames, 16:10 each. */
export const heroPhotos = {
  a: publicImage('hero-a'),
  b: publicImage('hero-b'),
  c: publicImage('hero-c'),
};

/** Gallery polaroids: 6 slots, 4:3 each. */
export const galleryPhotos = Array.from({ length: 6 }, (_, index) =>
  publicImage(`gallery-${index + 1}`),
);
