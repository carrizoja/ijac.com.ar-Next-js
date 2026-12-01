import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import rehypeStringify from "rehype-stringify";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

import type { Locale } from "@/i18n/routing";
import { blogFrontmatterSchema, type BlogFrontmatter } from "./schema";

export type { BlogPostType } from "./schema";

export interface BlogPost extends BlogFrontmatter {
  id: string;
  locale: Locale;
  /** Body rendered to HTML. Raw HTML in the Markdown is dropped, not passed through. */
  html: string;
}

export interface BlogPostPair {
  id: string;
  es: BlogPost;
  en: BlogPost;
}

export class BlogContentError extends Error {
  constructor(id: string, problem: string) {
    super(`Blog post "${id}": ${problem}`);
    this.name = "BlogContentError";
  }
}

const LOCALES: readonly Locale[] = ["es", "en"];

/** Fields that describe the post itself, so both languages must agree on them. */
const SHARED_FIELDS = ["date", "type", "service"] as const;

// remark-rehype drops raw HTML unless allowDangerousHtml is set; keep it that way.
const markdown = unified().use(remarkParse).use(remarkRehype).use(rehypeStringify);

/** The literal text of a top-level `key: value` line in raw YAML frontmatter. */
function rawScalar(yaml: string, key: string): string | undefined {
  return new RegExp(`^${key}:\\s*["']?([^"'\\s#]+)`, "m").exec(yaml)?.[1];
}

function readPost(dir: string, id: string, locale: Locale): BlogPost {
  const file = path.join(dir, `${locale}.md`);
  if (!existsSync(file)) throw new BlogContentError(id, `missing ${locale}.md`);

  const { data, content, matter: rawFrontmatter } = matter(readFileSync(file, "utf8"));
  // YAML turns an unquoted date into a Date and silently rolls an impossible
  // one over (2026-02-30 becomes March 2). Validate the text as written.
  for (const key of ["date", "updated"]) {
    if (data[key] instanceof Date) data[key] = rawScalar(rawFrontmatter, key) ?? data[key].toISOString();
  }

  const parsed = blogFrontmatterSchema.safeParse(data);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((issue) => `${issue.path.join(".") || "frontmatter"} ${issue.message}`)
      .join("; ");
    throw new BlogContentError(id, `${locale}.md: ${issues}`);
  }

  return { ...parsed.data, id, locale, html: String(markdown.processSync(content)) };
}

function assertUniqueSlugs(pairs: BlogPostPair[]) {
  for (const locale of LOCALES) {
    const seen = new Map<string, string>();
    for (const pair of pairs) {
      const slug = pair[locale].slug;
      const other = seen.get(slug);
      if (other) {
        throw new BlogContentError(pair.id, `${locale}.md slug "${slug}" is already used by "${other}"`);
      }
      seen.set(slug, pair.id);
    }
  }
}

/**
 * Reads every `<post-id>/{es,en}.md` pair under `contentDir`, newest first
 * (ties by id). Throws BlogContentError on any invalid or incomplete post,
 * so a broken post fails the build instead of shipping.
 */
export function loadBlogPosts(contentDir: string): BlogPostPair[] {
  if (!existsSync(contentDir)) return [];

  const ids = readdirSync(contentDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  const pairs = ids.map((id): BlogPostPair => {
    const dir = path.join(contentDir, id);
    const es = readPost(dir, id, "es");
    const en = readPost(dir, id, "en");

    for (const field of SHARED_FIELDS) {
      if (es[field] !== en[field]) {
        throw new BlogContentError(id, `${field} differs between es.md (${es[field]}) and en.md (${en[field]})`);
      }
    }

    return { id, es, en };
  });

  assertUniqueSlugs(pairs);

  return pairs.sort((a, b) => b.es.date.localeCompare(a.es.date) || a.id.localeCompare(b.id));
}
