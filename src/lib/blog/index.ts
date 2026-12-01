import path from "node:path";

import type { Locale } from "@/i18n/routing";
import { loadBlogPosts, type BlogPost, type BlogPostPair } from "./load";

export { BlogContentError, loadBlogPosts } from "./load";
export type { BlogPost, BlogPostPair, BlogPostType } from "./load";

/** Query helpers over a loaded set of posts, kept in the loader's order. */
export function createBlogIndex(pairs: BlogPostPair[]) {
  return {
    getBlogPostPairs: (): BlogPostPair[] => pairs,
    getBlogPosts: (locale: Locale): BlogPost[] => pairs.map((pair) => pair[locale]),
    getBlogPostBySlug: (slug: string, locale: Locale): BlogPost | undefined =>
      pairs.find((pair) => pair[locale].slug === slug)?.[locale],
    getBlogPostPair: (id: string): BlogPostPair | undefined => pairs.find((pair) => pair.id === id),
    getBlogPostsForService: (serviceSlugEs: string, locale: Locale): BlogPost[] =>
      pairs.filter((pair) => pair.es.service === serviceSlugEs).map((pair) => pair[locale]),
  };
}

let siteIndex: ReturnType<typeof createBlogIndex> | undefined;

/** The site's posts from content/blog, read once per build. */
function site() {
  siteIndex ??= createBlogIndex(loadBlogPosts(path.join(process.cwd(), "content/blog")));
  return siteIndex;
}

export const getBlogPostPairs = () => site().getBlogPostPairs();
export const getBlogPosts = (locale: Locale) => site().getBlogPosts(locale);
export const getBlogPostBySlug = (slug: string, locale: Locale) => site().getBlogPostBySlug(slug, locale);
export const getBlogPostPair = (id: string) => site().getBlogPostPair(id);
export const getBlogPostsForService = (serviceSlugEs: string, locale: Locale) =>
  site().getBlogPostsForService(serviceSlugEs, locale);
