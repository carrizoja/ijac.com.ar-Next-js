import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

import { BlogContentError, loadBlogPosts } from "./load";

let roots: string[] = [];

afterEach(() => {
  for (const root of roots) rmSync(root, { recursive: true, force: true });
  roots = [];
});

type Front = Record<string, string | undefined>;

function frontmatter(fields: Front): string {
  const lines = Object.entries(fields)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`);
  return `---\n${lines.join("\n")}\n---\n`;
}

const base = {
  date: "2026-12-01",
  type: "case-study",
  service: "redes-wifi-cableado",
  cover: "https://res.cloudinary.com/demo/image/upload/v1/blog/cover.jpg",
};

function esFront(overrides: Front = {}): Front {
  return {
    title: "Red Wi-Fi para una oficina en Caballito",
    description: "Cobertura pareja en tres pisos.",
    slug: "wifi-oficina-caballito",
    ...base,
    coverAlt: "Rack de red",
    ...overrides,
  };
}

function enFront(overrides: Front = {}): Front {
  return {
    title: "Wi-Fi for an office in Caballito",
    description: "Even coverage across three floors.",
    slug: "office-wifi-caballito",
    ...base,
    coverAlt: "Network rack",
    ...overrides,
  };
}

const body = "\n## El problema\n\nLa señal no llegaba al tercer piso.\n";

/** Writes `files` (relative path → content) into a fresh temp content dir. */
function contentDir(files: Record<string, string>): string {
  const root = mkdtempSync(path.join(tmpdir(), "blog-"));
  roots.push(root);
  for (const [relative, content] of Object.entries(files)) {
    const file = path.join(root, relative);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, content);
  }
  return root;
}

function post(id: string, es: Front, en: Front, text = body): Record<string, string> {
  return {
    [`${id}/es.md`]: frontmatter(es) + text,
    [`${id}/en.md`]: frontmatter(en) + text,
  };
}

function expectRejection(dir: string, ...fragments: string[]) {
  let error: unknown;
  try {
    loadBlogPosts(dir);
  } catch (caught) {
    error = caught;
  }
  expect(error).toBeInstanceOf(BlogContentError);
  for (const fragment of fragments) expect((error as Error).message).toContain(fragment);
}

describe("loadBlogPosts", () => {
  it("loads a valid pair with both locales and rendered HTML", () => {
    const [pair] = loadBlogPosts(contentDir(post("wifi-oficina-caballito", esFront(), enFront())));

    expect(pair.id).toBe("wifi-oficina-caballito");
    expect(pair.es).toMatchObject({ locale: "es", slug: "wifi-oficina-caballito", type: "case-study" });
    expect(pair.en).toMatchObject({ locale: "en", slug: "office-wifi-caballito", service: "redes-wifi-cableado" });
    expect(pair.es.html).toContain("<h2>El problema</h2>");
  });

  it("orders posts newest first, then by id", () => {
    const dir = contentDir({
      ...post("b-post", esFront({ slug: "b-es" }), enFront({ slug: "b-en" })),
      ...post("a-post", esFront({ slug: "a-es" }), enFront({ slug: "a-en" })),
      ...post(
        "newest",
        esFront({ slug: "n-es", date: "2026-12-10" }),
        enFront({ slug: "n-en", date: "2026-12-10" }),
      ),
    });

    expect(loadBlogPosts(dir).map((pair) => pair.id)).toEqual(["newest", "a-post", "b-post"]);
  });

  it("keeps an unquoted valid date as written", () => {
    const raw = (slug: string) =>
      `---\ntitle: T\ndescription: D\nslug: ${slug}\ndate: 2026-12-01\nupdated: 2026-12-15\ntype: guide\nservice: redes-wifi-cableado\ncover: https://res.cloudinary.com/demo/image/upload/v1/blog/cover.jpg\ncoverAlt: Rack\n---\n`;
    const [pair] = loadBlogPosts(contentDir({ "p/es.md": raw("p-es"), "p/en.md": raw("p-en") }));

    expect(pair.es.date).toBe("2026-12-01");
    expect(pair.en.updated).toBe("2026-12-15");
  });

  it("returns no posts when the directory is missing", () => {
    expect(loadBlogPosts(path.join(tmpdir(), "blog-does-not-exist-xyz"))).toEqual([]);
  });

  it("ignores stray files next to post folders", () => {
    const dir = contentDir({
      ".DS_Store": "junk",
      ...post("wifi-oficina-caballito", esFront(), enFront()),
      "wifi-oficina-caballito/cover.jpg": "binary",
    });

    expect(loadBlogPosts(dir)).toHaveLength(1);
  });

  it("drops raw HTML from the body", () => {
    const dir = contentDir(
      post("p", esFront(), enFront(), '\nHola\n\n<script>alert(1)</script>\n\n<iframe src="x"></iframe>\n'),
    );

    const [pair] = loadBlogPosts(dir);
    expect(pair.es.html).not.toContain("<script");
    expect(pair.es.html).not.toContain("<iframe");
  });

  describe("rejects", () => {
    it("a post without its English file", () => {
      expectRejection(contentDir({ "solo/es.md": frontmatter(esFront()) + body }), 'Blog post "solo"', "en.md");
    });

    it("an empty post folder", () => {
      const dir = contentDir({ ...post("ok", esFront(), enFront()) });
      mkdirSync(path.join(dir, "vacio"));
      expectRejection(dir, 'Blog post "vacio"', "es.md");
    });

    it("a missing title", () => {
      expectRejection(contentDir(post("p", esFront({ title: undefined }), enFront())), 'Blog post "p"', "title");
    });

    it("an unknown type", () => {
      expectRejection(contentDir(post("p", esFront({ type: "news" }), enFront({ type: "news" }))), '"p"', "type");
    });

    it("a calendar-invalid date", () => {
      expectRejection(
        contentDir(post("p", esFront({ date: "2026-02-30" }), enFront({ date: "2026-02-30" }))),
        '"p"',
        "date",
      );
    });

    it("an unquoted calendar-invalid date instead of rolling it over", () => {
      const raw = (date: string, slug: string) =>
        `---\ntitle: T\ndescription: D\nslug: ${slug}\ndate: ${date}\ntype: guide\nservice: redes-wifi-cableado\n---\n`;
      expectRejection(
        contentDir({ "p/es.md": raw("2026-02-30", "p-es"), "p/en.md": raw("2026-02-30", "p-en") }),
        '"p"',
        "date",
      );
    });

    it.each(["Diseño-UX", "a/b"])("the slug %s", (slug) => {
      expectRejection(contentDir(post("p", esFront({ slug }), enFront())), '"p"', "slug");
    });

    it("an unknown service", () => {
      expectRejection(
        contentDir(post("p", esFront({ service: "no-existe" }), enFront({ service: "no-existe" }))),
        '"p"',
        "service",
      );
    });

    it("a date that differs between languages", () => {
      expectRejection(contentDir(post("p", esFront(), enFront({ date: "2026-11-30" }))), '"p"', "date");
    });

    it("two posts sharing an English slug", () => {
      const dir = contentDir({
        ...post("uno", esFront({ slug: "uno" }), enFront({ slug: "same" })),
        ...post("dos", esFront({ slug: "dos" }), enFront({ slug: "same" })),
      });
      expectRejection(dir, "slug", "same");
    });

    it("a cover that is not a Cloudinary upload, which the site cannot resize", () => {
      expectRejection(
        contentDir(post("p", esFront({ cover: "https://example.com/cover.jpg", coverAlt: "Rack" }), enFront())),
        '"p"',
        "cover",
      );
    });

    it("a missing cover", () => {
      expectRejection(contentDir(post("p", esFront({ cover: undefined }), enFront())), '"p"', "cover");
    });

    it("a cover without alt text", () => {
      expectRejection(contentDir(post("p", esFront({ coverAlt: undefined }), enFront())), '"p"', "coverAlt");
    });
  });
});
