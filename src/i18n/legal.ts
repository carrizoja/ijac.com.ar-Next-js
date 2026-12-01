import { formatLongDate } from "./dates";

/**
 * Date each legal document's text last changed (YYYY-MM-DD), shared by the
 * Spanish page and its English translation. Update it when the wording changes.
 */
export const legalLastUpdated = {
  privacy: "2026-12-01",
  terms: "2025-08-15",
} as const;

/** Long date in the page's language. */
export const formatLegalDate = formatLongDate;
