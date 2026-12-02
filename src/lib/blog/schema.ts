import { z } from "zod";
import { isResizableCover } from "./cover";

import { getServiceSlugs } from "../../data/services";

export const blogPostTypes = ["case-study", "guide"] as const;

export type BlogPostType = (typeof blogPostTypes)[number];

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** A real calendar date in YYYY-MM-DD form (rejects 2026-02-30). */
const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "must be YYYY-MM-DD")
  .refine((value) => {
    const parsed = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  }, "is not a real calendar date");

export const blogFrontmatterSchema = z
  .object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    slug: z.string().regex(SLUG, "must be lowercase words joined by hyphens"),
    date: isoDate,
    updated: isoDate.optional(),
    type: z.enum(blogPostTypes),
    service: z
      .string()
      .refine((slug) => getServiceSlugs().includes(slug), "is not a service slug from src/data/services.js"),
    neighborhood: z.string().trim().min(1).optional(),
    cover: z.url().refine(isResizableCover, "must be a Cloudinary upload URL (res.cloudinary.com/<cloud>/image/upload/v…/…)").optional(),
    coverAlt: z.string().trim().min(1).optional(),
  })
  .refine((front) => !front.cover || front.coverAlt, {
    path: ["coverAlt"],
    message: "is required when cover is set",
  });

export type BlogFrontmatter = z.infer<typeof blogFrontmatterSchema>;
