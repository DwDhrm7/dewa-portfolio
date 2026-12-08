"use client";

import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useScroll, type MotionValue } from "framer-motion";
import { useTone } from "./style";

const DESKTOP = "(min-width: 768px)";

/** Wide screens get the horizontal gallery; the server assumes one, which matches at scroll position zero. */
export function useIsDesktop() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(DESKTOP);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(DESKTOP).matches,
    () => true
  );
}

/**
 * A scene that holds the screen while the reader scrolls through it. `screens` is how many screen heights of
 * scrolling it lasts; the child receives the scene's progress from 0 to 1. Phones get a shorter hold, and a
 * reader who asked for reduced motion gets the scene laid out at rest, finished, without the hold.
 */
export default function Pinned({
  id,
  screens,
  className = "",
  children,
}: {
  id: string;
  screens: number;
  className?: string;
  children: (progress: MotionValue<number>) => ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const still = useMotionValue(1);
  const tone = useTone(id);

  if (reduce)
    return (
      <section id={id} ref={ref} data-scene {...tone} className={`relative min-h-svh ${className}`}>
        {children(still)}
      </section>
    );

  return (
    <section
      id={id}
      ref={ref}
      data-scene
      {...tone}
      style={{ ["--s" as string]: screens }}
      className={`relative h-[calc(var(--s)*80svh)] md:h-[calc(var(--s)*100svh)] ${className}`}
    >
      <div className="sticky top-0 h-svh overflow-hidden">{children(scrollYProgress)}</div>
    </section>
  );
}
