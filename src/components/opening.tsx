"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Link from "next/link";
import { links, projects } from "@/content/site";
import { GRID, Tick } from "./row";
import { Reel, SLIDE_MS } from "./reel";

const PAPER = "#e3e5e1";
const NIGHT = "#0e100f";

/** True on screens wide enough for the scroll scene (it pins the hero to the screen). */
function useWide() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia("(min-width: 1024px)");
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => false,
  );
}

/** Eases in and out, so the reel starts and settles gently. */
const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * The opening: the hero on light paper with a small project reel. As you
 * scroll, the page dims to black and the reel grows until it fills the
 * screen. On phones, and with reduced motion, the two simply follow each other.
 */
export function Opening() {
  const reduced = useReducedMotion();
  const wide = useWide();
  const [index, setIndex] = useState(0);

  // The reel moves on to the next project every few seconds.
  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % projects.length);
    }, SLIDE_MS);
    return () => clearInterval(timer);
  }, []);

  if (reduced || !wide) {
    return (
      <>
        <section className="bg-paper text-ink">
          <Hero index={index} animate={!reduced} />
        </section>
        {/* On phones the hero's reel is enough; on wide screens it gets its full-size moment. */}
        <section aria-hidden="true" className="hidden px-4 pt-4 lg:block">
          <div className="relative aspect-[16/9] max-h-[88svh] w-full overflow-hidden rounded-[18px]">
            <Reel index={index} size="large" animate={!reduced} />
          </div>
        </section>
      </>
    );
  }
  return <Scene index={index} />;
}

function Scene({ index }: { index: number }) {
  const scene = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLAnchorElement>(null);

  const { scrollYProgress } = useScroll({ target: scene, offset: ["start start", "end end"] });
  const grow = useTransform(scrollYProgress, [0.06, 0.6], [0, 1], { clamp: true });
  const eased = useTransform(grow, smooth);

  const background = useTransform(eased, [0, 1], [PAPER, NIGHT]);
  const heroOpacity = useTransform(eased, [0, 0.55], [1, 0]);
  const heroY = useTransform(eased, [0, 1], [0, -24]);
  const detail = useTransform(eased, [0.55, 1], [0, 1]);

  // Where the small reel sits in the hero, relative to the full-size reel:
  // the large reel starts scaled down exactly on top of it and grows from there.
  const fromX = useMotionValue(0);
  const fromY = useMotionValue(0);
  const fromScaleX = useMotionValue(1);
  const fromScaleY = useMotionValue(1);
  const [measured, setMeasured] = useState(false);
  useEffect(() => {
    const measure = () => {
      const s = stage.current?.getBoundingClientRect();
      const c = slot.current?.getBoundingClientRect();
      if (!s || !c || !c.width) return;
      // The large reel is inset 16px inside the stage.
      const width = s.width - 32;
      const height = s.height - 32;
      fromX.set(c.left - s.left - 16);
      fromY.set(c.top - s.top - 16);
      fromScaleX.set(c.width / width);
      fromScaleY.set(c.height / height);
      setMeasured(true);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (stage.current) observer.observe(stage.current);
    if (slot.current) observer.observe(slot.current);
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [fromX, fromY, fromScaleX, fromScaleY]);

  const x = useTransform([eased, fromX], ([g, from]: number[]) => from * (1 - g));
  const y = useTransform([eased, fromY], ([g, from]: number[]) => from * (1 - g));
  const scaleX = useTransform([eased, fromScaleX], ([g, from]: number[]) => from + (1 - from) * g);
  const scaleY = useTransform([eased, fromScaleY], ([g, from]: number[]) => from + (1 - from) * g);
  // Corners stay 14px to 18px on screen, whatever the scale.
  const borderRadius = useTransform([eased, scaleX, scaleY], ([g, sx, sy]: number[]) => {
    const r = 14 + 4 * g;
    return `${r / sx}px / ${r / sy}px`;
  });

  return (
    <section ref={scene} className="relative h-[230svh]">
      <motion.div ref={stage} style={{ backgroundColor: background }} className="sticky top-0 h-svh overflow-hidden text-ink">
        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="h-full">
          <Hero index={index} animate slotRef={slot} hideReel={measured} />
        </motion.div>
        <motion.div
          aria-hidden="true"
          style={{
            x,
            y,
            scaleX,
            scaleY,
            borderRadius,
            transformOrigin: "0 0",
            opacity: measured ? 1 : 0,
            ["--detail" as string]: detail,
          }}
          className="pointer-events-none absolute inset-4 overflow-hidden will-change-transform"
        >
          <Reel index={index} size="large" animate />
        </motion.div>
      </motion.div>
    </section>
  );
}

function Hero({
  index,
  animate,
  slotRef,
  hideReel = false,
}: {
  index: number;
  animate: boolean;
  slotRef?: React.Ref<HTMLAnchorElement>;
  hideReel?: boolean;
}) {
  return (
    <div className="flex h-full min-h-svh flex-col">
      <header className={`${GRID} border-b border-rule-ink`}>
        <div className="flex flex-col gap-1 px-5 py-6 sm:px-8">
          <a href="#top" className="text-lg font-semibold tracking-[-0.01em]">
            Shubhayu Bhowmick
          </a>
          <span className="text-sm text-ink-muted">AI engineer, India</span>
        </div>
        <nav
          aria-label="Main"
          className="relative flex flex-wrap items-center justify-between gap-4 px-5 pb-5 sm:px-8 lg:border-l lg:border-rule-ink lg:py-5 lg:pl-10"
        >
          <Tick tone="ink" edge="bottom" />
          <div className="flex flex-wrap gap-x-7 gap-y-2 text-[15px]">
            <a href="#work" className="hover:opacity-70">Work</a>
            <a href="#how" className="hover:opacity-70">How I work</a>
            <Link href="/thoughts" className="hover:opacity-70">Writing</Link>
            <a href="#about" className="hover:opacity-70">About</a>
          </div>
          <a
            href={`mailto:${links.email}`}
            className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-[15px] font-medium text-paper transition-opacity hover:opacity-85"
          >
            Email me
          </a>
        </nav>
      </header>

      <div className={`${GRID} flex-1`}>
        <div className="order-2 flex flex-col justify-between gap-8 px-5 pt-2 pb-8 sm:px-8 lg:order-1 lg:pt-10">
          <p className="max-w-[300px] text-base leading-relaxed text-pretty text-ink-soft">
            I studied data science at IIT Madras. Now I build AI agents that write code, and the checks that keep them
            honest.
          </p>
          <div className="flex gap-6 text-[15px] lg:flex-col lg:gap-2.5">
            <a href={links.github} className="hover:opacity-70">GitHub</a>
            <a href={links.linkedin} className="hover:opacity-70">LinkedIn</a>
            <a href={links.x} className="hover:opacity-70">X</a>
          </div>
        </div>

        <div className="order-1 flex flex-col justify-between gap-10 px-5 pt-10 pb-6 sm:px-8 lg:order-2 lg:border-l lg:border-rule-ink lg:pt-14 lg:pb-8 lg:pl-10">
          <h1 className="max-w-[980px] text-[clamp(44px,6.2vw,96px)] leading-[0.98] font-medium tracking-[-0.045em] text-balance">
            I build AI tools that check their own work.
          </h1>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <dl className="flex flex-wrap gap-x-12 gap-y-6">
              <div className="flex flex-col-reverse gap-1.5">
                <dt className="text-sm text-ink-muted">products, all live</dt>
                <dd className="text-[clamp(32px,3vw,44px)] leading-none font-medium tracking-[-0.03em]">4</dd>
              </div>
              <div className="flex flex-col-reverse gap-1.5">
                <dt className="text-sm text-ink-muted">BS, Data Science</dt>
                <dd className="text-[clamp(32px,3vw,44px)] leading-none font-medium tracking-[-0.03em]">IIT Madras</dd>
              </div>
            </dl>
            <a
              ref={slotRef}
              href="#work"
              aria-label={`${projects[index].name}, one of four projects. See the work.`}
              className={`relative block aspect-[16/10] w-full overflow-hidden rounded-[14px] sm:w-[min(520px,46vw,calc((100svh-430px)*1.6))] ${hideReel ? "opacity-0" : ""}`}
            >
              <Reel index={index} size="small" animate={animate} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
