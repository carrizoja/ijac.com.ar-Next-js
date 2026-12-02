import Link from "next/link";

import { blogContent } from "@/i18n/blog";
import { getBlogPostHref, type Locale } from "@/i18n/routing";
import type { BlogPost } from "@/lib/blog";

/** "Related articles" on a service page; renders nothing when the service has no posts. */
export function RelatedPosts({ posts, locale }: { posts: BlogPost[]; locale: Locale }) {
  if (posts.length === 0) return null;
  const copy = blogContent[locale];

  return (
    <section className="px-4 pb-18 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-neutral-950/80 dark:shadow-xl sm:p-8 lg:p-10">
        <h2 className="text-2xl font-bold font-heading text-neutral-900 dark:text-white sm:text-3xl">
          {copy.relatedHeading}
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <li
              key={post.id}
              className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-link dark:text-brand-green">
                {copy.typeLabel[post.type]}
              </p>
              <Link
                href={getBlogPostHref(post.slug, locale)}
                className="mt-2 block font-heading text-lg font-semibold text-neutral-900 hover:text-brand-link-hover dark:text-white dark:hover:text-brand-green-hover"
              >
                {post.title}
              </Link>
              <p className="mt-2 text-sm leading-6 text-neutral-700 dark:text-neutral-300">{post.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
