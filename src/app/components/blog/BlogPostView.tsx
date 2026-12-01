import Image from "next/image";

import { Breadcrumbs } from "../Breadcrumbs";
import { blogContent } from "@/i18n/blog";
import { formatLongDate } from "@/i18n/dates";
import { getBlogPostHref, getServiceDetailHref, localizePath, type Locale } from "@/i18n/routing";
import { getWhatsAppUrl } from "@/i18n/whatsapp";
import type { BlogPost } from "@/lib/blog";

const ctaClass =
  "inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500";

export function BlogPostView({ post, locale }: { post: BlogPost; locale: Locale }) {
  const copy = blogContent[locale];
  const breadcrumbItems = [
    { name: copy.breadcrumbHome, href: localizePath("/", locale) },
    { name: copy.heading, href: localizePath("/blog", locale) },
    { name: post.title, href: getBlogPostHref(post.slug, locale) },
  ];

  return (
    <main className="min-h-screen bg-background text-neutral-900 dark:bg-black dark:text-white">
      <article className="px-4 pt-28 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs items={breadcrumbItems} locale={locale} />

          <p className="mb-4 inline-flex rounded-full border border-green-600/30 bg-green-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-green-800 dark:border-green-400/30 dark:bg-green-400/10 dark:text-green-300">
            {copy.typeLabel[post.type]}
          </p>
          <h1 className="font-heading text-4xl font-bold leading-tight text-neutral-900 dark:text-white sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 flex flex-wrap gap-x-3 text-sm text-neutral-600 dark:text-neutral-400">
            <time dateTime={post.date}>{formatLongDate(post.date, locale)}</time>
            {post.updated ? (
              <span>
                {copy.updatedLabel}: <time dateTime={post.updated}>{formatLongDate(post.updated, locale)}</time>
              </span>
            ) : null}
            {post.neighborhood ? <span>{post.neighborhood}</span> : null}
          </p>

          {post.cover && post.coverAlt ? (
            <Image
              src={post.cover}
              alt={post.coverAlt}
              width={1600}
              height={900}
              unoptimized
              priority
              className="mt-8 h-auto w-full rounded-3xl border border-neutral-200 object-cover dark:border-white/10"
            />
          ) : null}

          {/* Repo-authored Markdown; the loader drops any raw HTML before it gets here. */}
          <div className="blog-body mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />

          <aside className="mt-14 rounded-3xl border border-neutral-200 bg-neutral-50 p-6 dark:border-white/10 dark:bg-white/[0.04] sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-neutral-900 dark:text-white">
              {copy.serviceCtaHeading}
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={getServiceDetailHref(post.service, locale)}
                className={`${ctaClass} bg-neutral-900 text-white hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200`}
              >
                {copy.serviceCtaLink}
              </a>
              <a
                href={getWhatsAppUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${ctaClass} bg-green-600 text-white hover:bg-green-700`}
              >
                {copy.whatsappCta}
              </a>
            </div>
          </aside>
        </div>
      </article>
    </main>
  );
}
