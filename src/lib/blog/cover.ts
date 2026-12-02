import { cloudinaryImage } from "@/app/lib/cloudinary";

/** The post page's cover: 16:9, cropped around the subject, in the browser's best format. */
export const COVER_WIDTH = 1600;
export const COVER_HEIGHT = 900;

/** Link previews (WhatsApp, Facebook, LinkedIn, X): 1200x630, as JPEG for scrapers that can't read AVIF. */
export const SHARE_WIDTH = 1200;
export const SHARE_HEIGHT = 630;

export function coverImageUrl(cover: string): string {
  return cloudinaryImage(cover, `f_auto,q_auto,c_fill,g_auto,w_${COVER_WIDTH},h_${COVER_HEIGHT}`);
}

export function coverShareUrl(cover: string): string {
  return cloudinaryImage(cover, `f_jpg,q_auto,c_fill,g_auto,w_${SHARE_WIDTH},h_${SHARE_HEIGHT}`);
}

/** True for a Cloudinary upload URL, the only kind the crops above can resize. */
export function isResizableCover(cover: string): boolean {
  return cloudinaryImage(cover, "t") !== cover;
}
