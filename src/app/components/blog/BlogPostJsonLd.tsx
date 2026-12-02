import type { BlogPost } from "@/lib/blog";
import { coverImageUrl } from "@/lib/blog/cover";

const SITE = "https://ijac.com.ar";

export function BlogPostJsonLd({ post }: { post: BlogPost }) {
  const path = post.locale === "es" ? `/blog/${post.slug}/` : `/en/blog/${post.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: post.locale === "es" ? "es-AR" : "en",
    url: `${SITE}${path}`,
    mainEntityOfPage: `${SITE}${path}`,
    ...(post.cover ? { image: coverImageUrl(post.cover) } : {}),
    author: { "@type": "Person", name: "José Carrizo" },
    publisher: { "@type": "Organization", name: "iJac IT Solutions", url: SITE },
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  );
}
