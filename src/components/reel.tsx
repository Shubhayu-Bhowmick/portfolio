import Image from "next/image";
import { projects } from "@/content/site";

export const SLIDE_MS = 3200;

/**
 * The project reel: one slide per project, in the project's own colour, with
 * its screenshot, name, a counter and a progress bar.
 *
 * "large" is laid out for the full screen. The opening scene draws it once and
 * scales it down to sit in the hero, so the small and large reel are the same
 * picture. Details that would be too small at that size (the counter and the
 * one-line description) read their opacity from the --detail variable.
 */
export function Reel({ index, size, animate }: { index: number; size: "small" | "large"; animate: boolean }) {
  const project = projects[index];
  const large = size === "large";
  const detail = { opacity: "var(--detail, 1)" };
  return (
    <div
      className="absolute inset-0 overflow-hidden transition-colors duration-700"
      style={{ background: project.panel, color: project.ink }}
    >
      <div className="absolute top-[9%] right-[5%] aspect-[1600/914] w-[58%]">
        {projects.map((p, i) => (
          <Image
            key={p.slug}
            src={p.image}
            alt=""
            fill
            priority={i === 0}
            sizes={large ? "58vw" : "(min-width: 640px) 300px, 58vw"}
            className={`rounded-[clamp(4px,0.6vw,10px)] object-cover object-top shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <span
        style={detail}
        className={`absolute tabular-nums ${large ? "top-7 left-8 text-sm sm:left-10" : "top-4 left-5 text-[13px]"}`}
      >
        {index + 1} / {projects.length}
      </span>
      <div className={`absolute flex flex-col ${large ? "bottom-14 left-8 gap-3 sm:left-10" : "bottom-8 left-5 gap-1"}`}>
        <span
          className={`font-semibold leading-[0.9] tracking-[-0.05em] ${large ? "text-[clamp(56px,9vw,140px)]" : "text-[clamp(28px,7vw,44px)] sm:text-[clamp(28px,3vw,44px)]"}`}
        >
          {project.name}
        </span>
        {large ? (
          <span style={detail} className="text-base opacity-80 sm:text-lg">
            {project.kind}
          </span>
        ) : null}
      </div>
      <span
        aria-hidden="true"
        className={`absolute grid grid-cols-4 ${large ? "right-8 bottom-6 left-8 gap-2 sm:right-10 sm:left-10" : "right-5 bottom-4 left-5 gap-1.5"}`}
      >
        {projects.map((p, i) => (
          <span key={p.slug} className="h-0.5 overflow-hidden bg-current/30">
            {i < index || (i === index && !animate) ? <span className="block h-full bg-current" /> : null}
            {i === index && animate ? (
              <span
                key={`fill-${index}`}
                className="block h-full origin-left bg-current"
                style={{ animation: `reel-fill ${SLIDE_MS}ms linear forwards` }}
              />
            ) : null}
          </span>
        ))}
      </span>
    </div>
  );
}
