import { cloudinaryImage } from "@/app/lib/cloudinary";

/** The post page's cover: 16:9, cropped around the subject, in the browser's best format. */
export const COVER_WIDTH = 1600;
export const COVER_HEIGHT = 900;

/** Link previews (WhatsApp, Facebook, LinkedIn, X): 1200x630, as JPEG for scrapers that can't read AVIF. */
export const SHARE_WIDTH = 1200;
export const SHARE_HEIGHT = 630;

/**
 * Applies `transformation` after any the cover URL already carries, such as `a_-90` to
 * turn a photo taken sideways, so the crop frames the corrected picture.
 */
function crop(cover: string, transformation: string): string {
  const own = cover.match(/\/image\/upload\/([^/]+)\/v\d+\//)?.[1];
  return cloudinaryImage(cover, own ? `${own}/${transformation}` : transformation);
}

export function coverImageUrl(cover: string): string {
  return crop(cover, `f_auto,q_auto,c_fill,g_auto,w_${COVER_WIDTH},h_${COVER_HEIGHT}`);
}

export function coverShareUrl(cover: string): string {
  return crop(cover, `f_jpg,q_auto,c_fill,g_auto,w_${SHARE_WIDTH},h_${SHARE_HEIGHT}`);
}

/** True for a Cloudinary upload URL, the only kind the crops above can resize. */
export function isResizableCover(cover: string): boolean {
  return cloudinaryImage(cover, "t") !== cover;
}
