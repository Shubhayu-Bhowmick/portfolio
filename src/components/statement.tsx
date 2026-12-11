"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

const TEXT =
  "Hosted models change without a version bump. Docs change without a changelog. Generated code calls functions that were never there. Most of building with AI is noticing. So I build the noticing: code checks what code can check, and a model handles only the rest.";

/** A paragraph whose words light up, grey to white, as it scrolls past. */
export function Statement() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = TEXT.split(" ");

  return (
    <p
      ref={ref}
      className="max-w-[960px] text-[clamp(28px,3.1vw,46px)] leading-[1.14] font-medium tracking-[-0.025em] text-pretty"
    >
      {reduced
        ? TEXT
        : words.map((word, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {word}
            </Word>
          ))}
    </p>
  );
}

function Word({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </>
  );
}
