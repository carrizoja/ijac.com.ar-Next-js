import type { Metadata } from "next";

import { BlogPostList } from "@/app/components/blog/BlogPostList";
import { blogContent } from "@/i18n/blog";
import { getSeoAlternates, SITE_SHARE_IMAGE_URL, siteShareImage } from "@/i18n/seo";
import { getBlogPosts } from "@/lib/blog";

const copy = blogContent.en;

export const metadata: Metadata = {
  title: copy.metaTitle + " | iJac IT Solutions",
  description: copy.metaDescription,
  alternates: getSeoAlternates("/blog", "en"),
  openGraph: {
    images: [siteShareImage],
    title: copy.metaTitle,
    description: copy.metaDescription,
    type: "website",
    locale: "en_US",
    siteName: "iJac IT Solutions",
  },
  // Set explicitly: page metadata replaces the layout's twitter block wholesale.
  twitter: {
    card: "summary_large_image",
    title: copy.metaTitle,
    description: copy.metaDescription,
    images: [SITE_SHARE_IMAGE_URL],
  },
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background text-neutral-900 dark:bg-black dark:text-white">
      <section className="px-4 pt-28 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-heading text-4xl font-bold text-neutral-900 dark:text-white sm:text-5xl">
            {copy.heading}
          </h1>
          <p className="mt-4 mb-10 text-lg text-neutral-700 dark:text-neutral-300">{copy.intro}</p>
          <BlogPostList posts={getBlogPosts("en")} locale="en" />
        </div>
      </section>
    </main>
  );
}
