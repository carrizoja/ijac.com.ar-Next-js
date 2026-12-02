/**
 * Static export turns off the next/image optimizer, so Cloudinary does the resizing.
 * Puts `transformation` into a Cloudinary upload URL, replacing any transformation it
 * already has; any other URL comes back unchanged.
 */
export function cloudinaryImage(url: string, transformation: string): string {
  const match = url.match(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?:([^/]+)\/)?(v\d+\/.+)$/);
  if (!match) return url;
  const [, prefix, , asset] = match;
  return `${prefix}${transformation}/${asset}`;
}
