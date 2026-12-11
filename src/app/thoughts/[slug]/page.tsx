import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { MDXComponents } from "mdx/types";
import { SiteHeader } from "@/components/site-header";
import { Row } from "@/components/row";
import { formatDate, posts } from "@/content/blogs/blogs";

const components: MDXComponents = {
  h1: (props) => <h2 className="mt-14 mb-4 text-[30px] leading-tight font-medium tracking-[-0.02em]" {...props} />,
  h2: (props) => <h2 className="mt-14 mb-4 text-[30px] leading-tight font-medium tracking-[-0.02em]" {...props} />,
  h3: (props) => <h3 className="mt-10 mb-3 text-[22px] leading-snug font-medium" {...props} />,
  p: (props) => <p className="mb-5 text-[18px] leading-[1.7] text-soft" {...props} />,
  a: (props) => <a className="text-light underline decoration-light/40 underline-offset-4 hover:decoration-light" {...props} />,
  strong: (props) => <strong className="font-semibold text-light" {...props} />,
  ul: (props) => <ul className="mb-6 list-disc space-y-2 pl-6 text-[18px] leading-[1.65] text-soft marker:text-dim" {...props} />,
  ol: (props) => <ol className="mb-6 list-decimal space-y-2 pl-6 text-[18px] leading-[1.65] text-soft marker:text-dim" {...props} />,
  hr: () => <hr className="my-12 border-rule" />,
  blockquote: (props) => <blockquote className="mb-6 border-l border-light/30 pl-5 text-soft italic" {...props} />,
  pre: (props) => (
    <pre
      className="mb-6 overflow-x-auto rounded-xl bg-night-raised p-5 font-mono text-[14px] leading-[1.6] text-soft [&>code]:bg-transparent [&>code]:p-0"
      {...props}
    />
  ),
  code: (props) => <code className="rounded bg-night-raised px-1.5 py-0.5 font-mono text-[0.88em] text-light" {...props} />,
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/thoughts/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/thoughts/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date },
  };
}

async function readPost(slug: string) {
  try {
    const source = await fs.readFile(path.join(process.cwd(), "src/content/blogs", `${slug}.mdx`), "utf8");
    // The page shows the title itself, so a leading "# Title" line in the file is dropped.
    return source.replace(/^\s*#\s+[^\n]*\n/, "");
  } catch {
    return null;
  }
}

export default async function PostPage({ params }: PageProps<"/thoughts/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  const source = post ? await readPost(post.slug) : null;
  if (!post || source === null) notFound();

  return (
    <>
      <SiteHeader />
      <main>
        <Row
          rail={
            <div className="flex flex-col gap-3 text-[15px]">
              <Link href="/thoughts" className="hover:opacity-70">
                All writing
              </Link>
              <span className="text-dim">
                {formatDate(post.date)}
                {post.from ? `, from ${post.from}` : ""}
              </span>
            </div>
          }
          mainClassName="lg:pb-24"
        >
          <article className="max-w-[720px]">
            <h1 className="mb-10 text-[clamp(34px,4vw,56px)] leading-[1.04] font-medium tracking-[-0.035em] text-balance">
              {post.title}
            </h1>
            <MDXRemote source={source} components={components} options={{ blockJS: true }} />
          </article>
        </Row>
      </main>
    </>
  );
}
