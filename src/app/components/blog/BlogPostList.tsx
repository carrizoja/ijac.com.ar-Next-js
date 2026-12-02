import Link from "next/link";

import { blogContent } from "@/i18n/blog";
import { formatLongDate } from "@/i18n/dates";
import { getBlogPostHref, type Locale } from "@/i18n/routing";
import { getServiceCopyForLocale } from "@/i18n/services/catalog";
import type { BlogPost } from "@/lib/blog";

export function BlogPostList({ posts, locale }: { posts: BlogPost[]; locale: Locale }) {
  const copy = blogContent[locale];

  return (
    <ul className="grid gap-6">
      {posts.map((post) => {
        const service = getServiceCopyForLocale(post.service, locale);
        return (
          <li key={post.id}>
            <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm transition-colors hover:border-brand-green/50 dark:border-white/10 dark:bg-neutral-950/80 sm:p-8">
              <p className="mb-3 inline-flex rounded-full border border-brand-link/30 bg-brand-green/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-link dark:border-brand-green/30 dark:bg-brand-green/10 dark:text-brand-green">
                {copy.typeLabel[post.type]}
              </p>
              <h2 className="font-heading text-2xl font-bold text-neutral-900 dark:text-white">
                <Link
                  href={getBlogPostHref(post.slug, locale)}
                  className="hover:text-brand-link-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green dark:hover:text-brand-green-hover"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 flex flex-wrap gap-x-2 text-sm text-neutral-600 dark:text-neutral-400">
                <time dateTime={post.date}>{formatLongDate(post.date, locale)}</time>
                {post.neighborhood ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{post.neighborhood}</span>
                  </>
                ) : null}
                {service ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{service.title}</span>
                  </>
                ) : null}
              </p>
              <p className="mt-4 leading-7 text-neutral-700 dark:text-neutral-300">{post.description}</p>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
