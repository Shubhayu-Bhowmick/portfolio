import type { ReactNode } from "react";

/** The page's grid: a narrow left column, a hairline, and the main column. */
export const GRID = "grid lg:grid-cols-[clamp(240px,20vw,320px)_minmax(0,1fr)]";

/** A small square where the hairlines meet. */
export function Tick({ tone = "light", edge = "top" }: { tone?: "light" | "ink"; edge?: "top" | "bottom" }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute -left-[3px] hidden size-[5px] lg:block ${edge === "top" ? "-top-[3px]" : "-bottom-[3px]"} ${tone === "ink" ? "bg-ink" : "bg-light"}`}
    />
  );
}

export function Row({
  id,
  label,
  rail,
  children,
  railClassName = "",
  mainClassName = "",
  stickyRail = false,
}: {
  id?: string;
  /** Read by screen readers as the section's name. */
  label?: string;
  rail: ReactNode;
  children: ReactNode;
  railClassName?: string;
  mainClassName?: string;
  /** Keep the left column in view while the main column scrolls past. */
  stickyRail?: boolean;
}) {
  return (
    <section id={id} aria-label={label} className={`${GRID} scroll-mt-4 border-t border-rule`}>
      <div className={`px-5 pt-12 pb-6 sm:px-8 lg:pb-12 ${stickyRail ? "lg:sticky lg:top-0 lg:self-start" : ""} ${railClassName}`}>
        {rail}
      </div>
      <div className={`relative px-5 pb-14 sm:px-8 lg:border-l lg:border-rule lg:pt-12 lg:pl-10 ${mainClassName}`}>
        <Tick />
        {children}
      </div>
    </section>
  );
}
