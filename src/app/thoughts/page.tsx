import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { Row } from "@/components/row";
import { formatDate, posts } from "@/content/blogs/blogs";

export const metadata: Metadata = {
  title: "Writing",
  description: "Posts by Shubhayu Bhowmick on building with AI, measuring models and running them locally.",
  alternates: { canonical: "/thoughts" },
};

export default function WritingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Row
          rail={<h1 className="text-[15px] font-medium text-dim">Writing</h1>}
          mainClassName="lg:pb-24"
        >
          <ul>
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-rule first:pt-0 last:border-b-0">
                <Link href={`/thoughts/${post.slug}`} className="group flex flex-col gap-3 py-8">
                  <span className="text-sm text-dim">
                    {formatDate(post.date)}
                    {post.from ? `, from ${post.from}` : ""}
                  </span>
                  <span className="max-w-[820px] text-[clamp(26px,2.6vw,38px)] leading-[1.1] font-medium tracking-[-0.025em] text-balance group-hover:opacity-70">
                    {post.title}
                  </span>
                  <span className="max-w-[680px] text-base leading-relaxed text-dim">{post.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Row>
      </main>
    </>
  );
}
