import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Image slots — drop real photos into `public/images/` later, no code changes.
 *
 * We intentionally do NOT pull images from the old website. Every photo area
 * renders a local CSS placeholder until a file with one of the names below
 * exists at build time. Supported extensions: jpg, jpeg, png, webp, avif.
 */
const EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'avif'] as const;

export function publicImage(baseName: string): string | undefined {
  for (const ext of EXTENSIONS) {
    const relative = `images/${baseName}.${ext}`;
    if (existsSync(join(process.cwd(), 'public', relative))) {
      return `/${relative}`;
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
