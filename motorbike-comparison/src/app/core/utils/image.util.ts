/**
 * Resolves a bike image URL from an image key.
 * No file extensions are hard-coded here.
 */
export function resolveBikeImageUrl(imageKey: string): string {
  return `assets/images/bikes/${imageKey}`;
}
