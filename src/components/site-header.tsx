import Link from "next/link";
import { links } from "@/content/site";
import { GRID, Tick } from "./row";

/** The header on inner pages, in the same grid as the home page. */
export function SiteHeader() {
  return (
    <header className={`${GRID} border-b border-rule`}>
      <div className="flex flex-col gap-1 px-5 py-6 sm:px-8">
        <Link href="/" className="text-lg font-semibold tracking-[-0.01em]">
          Shubhayu Bhowmick
        </Link>
        <span className="text-sm text-dim">AI engineer, India</span>
      </div>
      <nav
        aria-label="Main"
        className="relative flex flex-wrap items-center justify-between gap-4 px-5 pb-5 sm:px-8 lg:border-l lg:border-rule lg:py-5 lg:pl-10"
      >
        <Tick edge="bottom" />
        <div className="flex flex-wrap gap-x-7 gap-y-2 text-[15px]">
          <Link href="/#work" className="hover:opacity-70">Work</Link>
          <Link href="/#how" className="hover:opacity-70">How I work</Link>
          <Link href="/thoughts" className="hover:opacity-70">Writing</Link>
          <Link href="/#about" className="hover:opacity-70">About</Link>
        </div>
        <a
          href={`mailto:${links.email}`}
          className="inline-flex min-h-11 items-center rounded-full bg-light px-5 text-[15px] font-medium text-night transition-opacity hover:opacity-85"
        >
          Email me
        </a>
      </nav>
    </header>
  );
}
