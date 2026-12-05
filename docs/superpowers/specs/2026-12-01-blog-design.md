# Blog design

Date: 2026-12-01. Status: draft for owner approval.

## Intent

Bring visitors searching locally (Almagro, Caballito, CABA) to the site and show them iJac has done the work before. Two kinds of posts:

- **Client jobs (case studies):** a real job, what the problem was, what was done, the result.
- **Common problems (guides):** a problem customers keep running into, how to recognize it, what to do, when to call a professional.

Every post links to the service it belongs to, so a reader can go from "this is my problem" to "this is who fixes it".

## How posts get made (owner's decision)

The owner tells Claude about a job or a problem. Claude drafts the post in Spanish and English, opens a PR, the owner reviews and merges, and Claude deploys. No CMS, no editor UI.

## Decisions

| Decision | Choice | Whose |
|---|---|---|
| Post types | Client jobs and common problems | Owner |
| Languages | Every post in Spanish and English | Owner |
| Authoring | Owner describes, Claude drafts, owner reviews the PR | Owner |
| Storage | Markdown files in the repo with a frontmatter header (approach A) | Owner picked A |
| Plain Markdown, no MDX | Enough for text, lists, images, links | Claude's call |
| URLs, nav, page layout, validation, cover images | See below | Claude's calls |

## Approaches considered

- **A. Markdown files in the repo (chosen).** Readable PRs, posts never touch code, two small build-time libraries. Rich in-post layouts need work later.
- **B. TypeScript data files** like `src/data/services.js`. No new dependencies, but long articles as code objects are painful to review.
- **C. Hosted CMS** (Sanity, Contentful). A web editor nobody would use, plus an account and a build-time external dependency.

## Goals

- A post is a pair of Markdown files; adding one never changes code.
- Posts are indexable and fully wired into local SEO: canonical, reciprocal hreflang, sitemap pairs, `BlogPosting` structured data tied to the business.
- Readers move between a post and its service in both directions.
- A broken post (missing translation, bad header, unknown service) fails the build, never ships half-done.

## Non-goals (for the first release)

- Tags, categories beyond the two types, pagination, search, comments, RSS, newsletter.
- Author pages or multiple authors.
- MDX or custom components inside posts.
- Scheduled publishing: a post is live once it is merged and deployed, whatever its `date`. (Claude's call.)
- Feeding posts into the chat-api knowledge base. Possible later; the chatbot keeps its approved service sources. (Claude's call.)

## Anti-goals (failure even if it works)

- Posts with invented facts, prices, or client details. Every fact comes from the owner.
- A client who can be identified without having agreed to it. Case studies stay anonymous ("a law firm in Almagro") unless the owner says the client agreed.
- Generic keyword filler written for search engines rather than for the person with the problem.
- A Spanish post whose English version says something different.
- Breaking an existing route, canonical or hreflang tag.

## Content model

```
content/blog/<post-id>/
  es.md
  en.md
```

`<post-id>` is a stable internal name (the Spanish slug at creation; it never changes even if a URL does).

Frontmatter, per file:

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Page `<h1>` and `<title>` |
| `description` | yes | Meta description and listing summary, about 150 characters |
| `slug` | yes | URL segment for that language; lowercase, hyphenated, unique per language |
| `date` | yes | `YYYY-MM-DD`, publication date; must match between `es.md` and `en.md` |
| `updated` | no | `YYYY-MM-DD`, last meaningful change |
| `type` | yes | `case-study` or `guide`; must match between the two files |
| `service` | yes | Canonical Spanish service slug from `src/data/services.js`; must match between the two files |
| `neighborhood` | no | For case studies, e.g. `Caballito` |
| `cover` | no | Cloudinary URL with `f_auto,q_auto,w_1600` like the service images |
| `coverAlt` | with `cover` | Alt text in that language |

The body is plain Markdown: headings from `##` down, paragraphs, lists, links, images, bold and italics. Images use absolute `https://res.cloudinary.com/...` URLs, like the rest of the site, and need alt text. (Claude's call.)

Validation at build time (a schema, e.g. zod, already used in `packages/`): every post folder has both files, every required field is valid, the shared fields match, the service exists, slugs are unique per language. Any failure throws with the post id and field, so `npm run build` stops.

## URLs and routing

- Spanish: `/blog/` (listing), `/blog/<slug-es>/` (post).
- English: `/en/blog/`, `/en/blog/<slug-en>/`.
- Static pages via `generateStaticParams`, `dynamicParams = false`, so an unknown slug is a 404.
- `/blog` is added to `availableEnglishPaths`. Post pairs need a slug mapping like the service pages: the language toggle and hreflang resolve `/blog/<slug-es>` ↔ `/en/blog/<slug-en>` through the post index, the same way `getServiceDetailHref` and `getSeoAlternates` resolve service slugs today.
- `sitemap.ts` emits a reciprocal pair for the listing and for every post (`lastModified` from `updated` or `date`).

## Pages

**Listing (`/blog/`, `/en/blog/`):** heading and one-line intro, then posts newest first. Each entry shows the type badge ("Caso real" / "Client job", "Guía" / "Guide"), title, date, neighborhood if any, description, and the service it belongs to.

```
Blog
Casos reales y soluciones a problemas comunes, en Almagro y CABA.

[Caso real] Red Wi-Fi para una oficina de 3 pisos en Caballito
12 de diciembre de 2026 · Caballito · Redes Wi-Fi y cableado
Cobertura pareja en los tres pisos sin cortar el cableado existente…

[Guía] Por qué la PC se pone lenta después de una actualización
…
```

**Post (`/blog/<slug>/`):** breadcrumb (Home › Blog › title), type badge, title, date (and "updated" if set), cover image (required), body, then a call-to-action box linking to the related service page and WhatsApp.

**Service detail pages:** a "Related posts" section ("Artículos relacionados" / "Related articles") listing the posts whose `service` matches, newest first, hidden when there are none.

**Navigation:** a "Blog" item in `NavbarIjac` and `HamburgerMenu`, both locales.

**Styling:** theme-aware (light and dark, every dark-only class paired per CLAUDE.md). Markdown output styled with element styles scoped to the post body; whether to add `@tailwindcss/typography` or hand-style is the builder's call. The existing `prose` classes on the legal pages are no-ops today because the plugin is not installed.

## SEO

- Per-post metadata: `title`, `description`, canonical, hreflang pair, Open Graph `article` with `publishedTime` / `modifiedTime` and the cover image.
- `BlogPosting` JSON-LD: headline, description, `datePublished`, `dateModified`, `inLanguage`, author (José Carrizo), publisher and `about` pointing at the business entity already described in `StructuredData.tsx`.
- Listing pages indexable with their own metadata.

## Launch

The blog ships with its first two posts, one client job and one guide, drafted from what the owner tells Claude. The feature is not merged without them, so the nav item, listing and sitemap never point at an empty blog. (Claude's call.)

No existing legacy redirect in `ClientRedirect` matches `/blog`, so the new routes do not collide with old WordPress URL handling.

## Testing

Strict TDD per `openspec/config.yaml`. At minimum:

- Loader: valid pair loads; each validation failure (missing translation, bad field, mismatched shared field, unknown service, duplicate slug) throws naming the post. Uses fixture folders, not the real content.
- Routing and SEO: post pairs resolve both ways with trailing slashes; listing pair; existing routes unchanged.
- Sitemap: listing and post pairs present with reciprocal alternates.
- Pages: listing order and fields per locale, post metadata and JSON-LD, related posts on a service page and hidden when none.
- Build check: canonical, hreflang and robots tags of every existing page unchanged against the live site.

## Left to the builder

- Markdown libraries (e.g. `gray-matter` plus `unified`/`remark`/`rehype`), file layout of the loader, typography approach, exact component structure, test file placement.
