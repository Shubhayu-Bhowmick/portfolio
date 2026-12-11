import Image from "next/image";
import Link from "next/link";
import { Opening } from "@/components/opening";
import { Statement } from "@/components/statement";
import { Row } from "@/components/row";
import { askAi, links, principles, projects } from "@/content/site";
import { formatDate, posts } from "@/content/blogs/blogs";

const label = "text-[15px] font-medium text-dim";

export default function Home() {
  return (
    <main id="top">
      <Opening />

      <div className="mt-3 sm:mt-4">
        <Row
          label="Why these projects"
          rail={<p className="max-w-[280px] text-[15px] leading-relaxed text-dim">Every project here started from the same itch.</p>}
          mainClassName="lg:pb-24"
        >
          <Statement />
        </Row>
      </div>

      <div id="work" className="scroll-mt-4">
        {projects.map((project, i) => (
          <Row
            key={project.slug}
            id={project.slug}
            label={project.name}
            stickyRail
            rail={
              <div className="flex flex-col gap-5">
                <span className="text-sm text-dim tabular-nums">
                  {i + 1} / {projects.length}
                </span>
                <h2 className="text-[34px] leading-none font-semibold tracking-[-0.03em]">{project.name}</h2>
                <p className="text-base leading-relaxed text-soft">{project.summary}</p>
                <p className="text-[15px] leading-relaxed text-dim">{project.decision}</p>
                <ul className="flex flex-wrap gap-1.5 text-[13px] text-soft">
                  {project.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-light/20 px-2.5 py-1">
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-5 text-[15px] font-medium">
                  {project.live ? (
                    <a href={project.live} className="hover:opacity-70">
                      Visit site
                    </a>
                  ) : null}
                  {project.code ? (
                    <a href={project.code} className="hover:opacity-70">
                      Read the code
                    </a>
                  ) : null}
                </div>
              </div>
            }
            mainClassName="flex flex-col gap-10"
          >
            <div className="flex justify-center rounded-2xl p-5 sm:p-11" style={{ background: project.panel }}>
              <Image
                src={project.image}
                alt={project.imageAlt}
                width={1600}
                height={914}
                sizes="(min-width: 1024px) 820px, 100vw"
                className="h-auto w-full max-w-[820px] rounded-lg shadow-[0_30px_60px_-30px_rgba(0,0,0,0.65)]"
              />
            </div>
            <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-8">
              {project.stats.map((stat) => (
                <div key={stat.value} className="flex flex-col-reverse gap-2">
                  <dt className="text-sm leading-snug text-dim">{stat.label}</dt>
                  <dd className="text-[clamp(36px,3.4vw,48px)] leading-none font-medium tracking-[-0.035em]">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Row>
        ))}
      </div>

      <Row id="how" rail={<h2 className={label}>How I work</h2>} mainClassName="lg:pt-6">
        <ul>
          {principles.map((p) => (
            <li
              key={p.title}
              className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-x-10 gap-y-3 border-b border-rule py-6 last:border-b-0"
            >
              <p className="text-[28px] leading-tight font-medium tracking-[-0.02em]">{p.title}</p>
              <p className="text-base leading-relaxed text-dim">{p.body}</p>
            </li>
          ))}
        </ul>
      </Row>

      <Row
        id="writing"
        rail={
          <div className="flex flex-col gap-3">
            <h2 className={label}>Writing</h2>
            <Link href="/thoughts" className="text-[15px] hover:opacity-70">
              All posts
            </Link>
          </div>
        }
      >
        <ul>
          {posts.slice(0, 3).map((post) => (
            <li key={post.slug} className="border-b border-rule last:border-b-0">
              <Link
                href={`/thoughts/${post.slug}`}
                className="group grid gap-x-10 gap-y-1 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline"
              >
                <span className="text-[clamp(22px,2vw,28px)] leading-tight font-medium tracking-[-0.02em] group-hover:opacity-70">
                  {post.title}
                </span>
                <span className="text-sm text-dim">
                  {formatDate(post.date)}
                  {post.from ? `, from ${post.from}` : ""}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Row>

      <Row
        label="Ask an AI about me"
        rail={
          <div className="flex flex-col gap-2.5">
            <h2 className={label}>Ask an AI about me</h2>
            <p className="max-w-[280px] text-[15px] leading-relaxed text-dim">
              Each one opens with a question about my work already written.
            </p>
          </div>
        }
        mainClassName="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] content-start gap-3"
      >
        {askAi.map((ai) => (
          <a
            key={ai.name}
            href={ai.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[72px] items-center rounded-[14px] border border-light/20 px-6 text-xl font-medium transition-colors hover:bg-light/[0.06]"
          >
            Ask {ai.name}
          </a>
        ))}
      </Row>

      <Row
        id="about"
        rail={
          <div className="flex flex-col gap-5">
            <h2 className={label}>About</h2>
            <Image
              src="/me.jpg"
              alt="Shubhayu Bhowmick"
              width={800}
              height={1000}
              sizes="260px"
              className="w-full max-w-[260px] rounded-[14px] grayscale"
            />
          </div>
        }
        mainClassName="flex flex-col gap-12 lg:pb-16"
      >
        <p className="max-w-[900px] text-[clamp(24px,2.4vw,34px)] leading-[1.25] font-medium tracking-[-0.02em] text-pretty">
          I studied data science at IIT Madras, and I build AI agents that write code, along with the checks that keep
          them honest: validating generated code against real SDKs, scoping what agents are allowed to do, and
          measuring models instead of trusting them.
        </p>
        <ul id="contact" className="grid scroll-mt-8 grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-x-10 text-base">
          {[
            { name: "Email", href: `mailto:${links.email}`, text: links.email },
            { name: "LinkedIn", href: links.linkedin, text: "shubhayu-bhowmick" },
            { name: "GitHub", href: links.github, text: "Shubhayu-Bhowmick" },
            { name: "X", href: links.x, text: "@kinda_shub" },
            { name: "dev.to", href: links.dev, text: "kinda_shub" },
          ].map((item) => (
            <li key={item.name}>
              <a href={item.href} className="flex justify-between gap-4 border-t border-rule py-4 hover:opacity-70">
                <span className="text-dim">{item.name}</span>
                <span className="truncate">{item.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </Row>

      <footer className="flex flex-col gap-10 border-t border-rule px-5 pt-14 pb-8 sm:px-8">
        <p aria-hidden="true" className="text-[clamp(64px,16.5vw,250px)] leading-[0.86] font-semibold tracking-[-0.055em]">
          Shubhayu
          <br />
          Bhowmick
        </p>
        <div className="flex flex-wrap justify-between gap-4 text-sm text-dim">
          <span>© {new Date().getFullYear()} Shubhayu Bhowmick</span>
          <span>Made in India</span>
        </div>
      </footer>
    </main>
  );
}
