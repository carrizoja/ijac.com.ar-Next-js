import { describe, expect, it } from "vitest";

import { formatLongDate } from "./dates";

describe("formatLongDate", () => {
  it.each([
    ["2026-12-01", "es", "1 de diciembre de 2026"],
    ["2026-12-01", "en", "December 1, 2026"],
    ["2025-01-31", "es", "31 de enero de 2025"],
  ] as const)("formats %s in %s as %s", (date, locale, expected) => {
    expect(formatLongDate(date, locale)).toBe(expected);
  });
});
