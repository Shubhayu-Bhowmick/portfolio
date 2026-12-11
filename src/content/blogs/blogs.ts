export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date, shown as e.g. "11 December 2026". */
  date: string;
  /** Where the post first came from, if anywhere. */
  from?: string;
};

// Newest first. Each slug has a matching .mdx file in this folder.
export const posts: Post[] = [
  {
    slug: "when-better-is-worse",
    title: "When “better” is worse: measuring a change to an LLM system",
    excerpt:
      "A prompt edit that improves the answers you look at can quietly break the ones you don't. Baselines and regressions are how you catch it.",
    date: "2026-12-11",
    from: "8 Frames",
  },
  {
    slug: "will-it-fit",
    title: "Will it fit? The memory math of running an LLM on your laptop",
    excerpt:
      "A model's size is one multiplication, and quantization is one rounding step. Here's how an 8B model goes from 16 GB to under 5.",
    date: "2026-12-11",
    from: "8 Frames",
  },
  {
    slug: "next-blog-template",
    title: "Build a blog app with Next.js 15 and Sanity.io",
    excerpt:
      "A step-by-step guide to a dynamic blog with Next.js 15 and Sanity.io: configure it, fetch your content and display it.",
    date: "2024-08-10",
  },
  {
    slug: "url-shortener",
    title: "Building a URL shortener with Next.js",
    excerpt: "A feature-rich URL shortener with Next.js, Drizzle ORM and Neon: analytics, QR codes and custom links.",
    date: "2024-08-08",
  },
];

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
