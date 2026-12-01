import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogPostJsonLd } from "@/app/components/blog/BlogPostJsonLd";
import { BlogPostView } from "@/app/components/blog/BlogPostView";
import { getBlogPostAlternates } from "@/i18n/seo";
import { getBlogPostBySlug, getBlogPostPair, getBlogPosts } from "@/lib/blog";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return getBlogPosts("es").map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug, "es");
  const pair = post && getBlogPostPair(post.id);
  if (!post || !pair) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: getBlogPostAlternates(pair, "es"),
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      locale: "es_AR",
      siteName: "iJac IT Solutions",
      publishedTime: post.date,
      ...(post.updated ? { modifiedTime: post.updated } : {}),
      ...(post.cover ? { images: [{ url: post.cover, alt: post.coverAlt }] } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug, "es");
  if (!post) notFound();

  return (
    <>
      <BlogPostJsonLd post={post} />
      <BlogPostView post={post} locale="es" />
    </>
  );
}
