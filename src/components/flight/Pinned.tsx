"use client";

import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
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

/** On phones, the screens between two beats of a scene. Closer than one, a quick thumb drags past a beat before it lets go. */
const STEP = 1;

/**
 * A scene that holds the screen while the reader scrolls through it, handing its progress (0 to 1) to the child.
 *
 * On wide screens the hold lasts `screens` screen heights. A flick on a phone covers several screens at once and
 * would fly past all of that, so phones move by `beats` instead: the progress values at which the scene is worth
 * stopping at. Each beat is a scroll-snap stop, so one swipe is one beat. The scene draws up to its first beat
 * while it slides in, and finishes whatever is left after its last beat while it slides out.
 *
 * A reader who asked for reduced motion gets the scene laid out at rest, finished, without the hold.
 */
export default function Pinned({
  id,
  screens,
  beats,
  className = "",
  children,
}: {
  id: string;
  screens: number;
  beats: number[];
  className?: string;
  children: (progress: MotionValue<number>) => ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const desktop = useIsDesktop();
  const held = beats.length > 1;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: desktop
      ? ["start start", "end end"]
      : held
        ? ["start end", "start start", "end end", "end start"]
        : ["start end", "start start", "end start"],
  });
  // the phone's raw progress splits evenly between sliding in, holding and sliding out
  const stops = held ? [0, ...beats.map((_, i) => (1 + i / (beats.length - 1)) / 3), 1] : [0, 0.5, 1];
  const progress = useTransform(scrollYProgress, desktop ? [0, 1] : stops, desktop ? [0, 1] : [0, ...beats, 1]);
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
      style={{ ["--s" as string]: screens, ["--t" as string]: 1 + (beats.length - 1) * STEP }}
      className={`relative h-[calc(var(--t)*100svh)] md:h-[calc(var(--s)*100svh)] ${className}`}
    >
      {beats.map((_, i) => (
        <div key={i} aria-hidden data-snap className="pointer-events-none absolute left-0 h-px w-px md:hidden" style={{ top: `${i * STEP * 100}svh` }} />
      ))}
      <div className="sticky top-0 h-svh overflow-hidden">{children(progress)}</div>
    </section>
  );
}
