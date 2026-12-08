"use client";

import { createContext, useContext } from "react";

/**
 * How the flight is dressed. The live page keeps black ink and left-aligned scenes; the prototype at
 * /tech/center tries centered scenes and burgundy (#32000C) as the realm's accent.
 */
export type FlightLook = "live" | "center";

export const FlightStyle = createContext<FlightLook>("live");
export const useCentered = () => useContext(FlightStyle) === "center";

/** The colours each look paints with: `--fa` for solid accents, `--fs` for the softer second voice of a title. */
export const PALETTE: Record<FlightLook, Record<string, string>> = {
  live: { "--fa": "#0a0a0a", "--fs": "#a3a3a3" },
  center: { "--fa": "#32000C", "--fs": "#32000C" },
};

/**
 * The ground each scene stands on. The live page is paper throughout with a dark toolkit; the prototype
 * alternates paper with black grain and burgundy cloth, the way a printed programme alternates its stock.
 */
export type Tone = "burgundy" | "black" | "glow";

const TONES: Record<FlightLook, Partial<Record<string, Tone>>> = {
  live: {},
  center: {
    launch: "burgundy",
    who: "black",
    focus: "glow",
    work: "black",
    research: "glow",
    journey: "glow",
    toolkit: "burgundy",
    contact: "black",
  },
};

export const toneOf = (look: FlightLook, scene: string) => TONES[look][scene];
export const isDark = (tone?: Tone) => tone === "burgundy" || tone === "black";

/** The attributes that put a scene on its ground; globals.css paints them. */
export function useTone(scene: string) {
  const tone = toneOf(useContext(FlightStyle), scene);
  return tone ? { "data-tone": tone, ...(isDark(tone) ? { "data-dark": "" } : {}) } : {};
}
