import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogPostJsonLd } from "@/app/components/blog/BlogPostJsonLd";
import { BlogPostView } from "@/app/components/blog/BlogPostView";
import { getBlogPostAlternates } from "@/i18n/seo";
import { getBlogPostBySlug, getBlogPostPair, getBlogPosts } from "@/lib/blog";
import { coverShareUrl, SHARE_HEIGHT, SHARE_WIDTH } from "@/lib/blog/cover";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

/** The layout's default share image, used when a post has no cover. */
const SITE_SHARE_IMAGE =
  "https://res.cloudinary.com/dovghglgj/image/upload/f_auto,q_auto:best,w_1200,h_630/v1755013017/ijac/logo_ijac_pos.png";

export async function generateStaticParams() {
  return getBlogPosts("en").map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug, "en");
  const pair = post && getBlogPostPair(post.id);
  if (!post || !pair) return {};
  const shareImage = post.cover ? coverShareUrl(post.cover) : SITE_SHARE_IMAGE;

  return {
    title: post.title + " | iJac IT Solutions",
    description: post.description,
    alternates: getBlogPostAlternates(pair, "en"),
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      locale: "en_US",
      siteName: "iJac IT Solutions",
      publishedTime: post.date,
      ...(post.updated ? { modifiedTime: post.updated } : {}),
      images: [
        post.cover
          ? { url: shareImage, width: SHARE_WIDTH, height: SHARE_HEIGHT, alt: post.coverAlt }
          : { url: shareImage, alt: "iJac IT Solutions" },
      ],
    },
    // Set explicitly: page metadata replaces the layout's twitter block wholesale.
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [shareImage],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug, "en");
  if (!post) notFound();

  return (
    <>
      <BlogPostJsonLd post={post} />
      <BlogPostView post={post} locale="en" />
    </>
  );
}
