"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

/**
 * Line drawings for the tech realm, in the same hand as the hero's rocket: one stroke weight, black on paper,
 * no fills. Each takes `p`, the progress of its moment on screen (0 to 1), and draws or moves with it.
 */

type P = { p: MotionValue<number> };

/** A stroke that draws itself while `p` runs from `from` to `to`. */
function Line({ p, d, from = 0, to = 1, ...rest }: P & { d: string; from?: number; to?: number } & React.SVGProps<SVGPathElement>) {
  const pathLength = useTransform(p, [from, to], [0, 1]);
  const opacity = useTransform(p, [from, from + 0.01], [0, 1]);
  // framer-motion types these props itself; the rest are plain SVG attributes
  return <motion.path d={d} style={{ pathLength, opacity }} {...(rest as object)} />;
}

/** Anything that fades in while `p` passes `at`. */
function Appear({ p, at, children }: P & { at: number; children: React.ReactNode }) {
  const opacity = useTransform(p, [at, at + 0.08], [0, 1]);
  return <motion.g style={{ opacity }}>{children}</motion.g>;
}

const svg = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};
const label = "font-headline text-[11px] font-bold uppercase tracking-[0.18em]";

/* ---------------------------------------------------------------- specialties */

export function VisionIcon({ p }: P) {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" {...svg}>
      <Line p={p} d="M20 100 C 55 50, 145 50, 180 100 C 145 150, 55 150, 20 100 Z" from={0} to={0.5} />
      <Line p={p} d="M100 72 a 28 28 0 1 1 0 56 a 28 28 0 1 1 0 -56" from={0.2} to={0.6} />
      <Line p={p} d="M100 90 a 10 10 0 1 1 0 20 a 10 10 0 1 1 0 -20" from={0.35} to={0.65} />
      {/* the detection box closing in on the eye */}
      <Line p={p} d="M44 50 h-16 v16 M156 50 h16 v16 M44 150 h-16 v-16 M156 150 h16 v-16" from={0.5} to={0.85} strokeWidth={2.2} />
      <Appear p={p} at={0.8}>
        <text x="28" y="40" stroke="none" fill="currentColor" className={label}>eye · 0.97</text>
      </Appear>
    </svg>
  );
}

export function IotIcon({ p }: P) {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" {...svg}>
      <Line p={p} d="M70 80 h60 v60 h-60 Z" from={0} to={0.35} />
      <Line p={p} d="M84 94 h32 v32 h-32 Z" from={0.15} to={0.45} />
      <Line
        p={p}
        d="M82 80 v-12 M100 80 v-12 M118 80 v-12 M82 140 v12 M100 140 v12 M118 140 v12 M70 92 h-12 M70 110 h-12 M70 128 h-12 M130 92 h12 M130 110 h12 M130 128 h12"
        from={0.3}
        to={0.6}
      />
      <Line p={p} d="M150 60 a 20 20 0 0 0 -20 -20" from={0.55} to={0.7} />
      <Line p={p} d="M166 60 a 36 36 0 0 0 -36 -36" from={0.65} to={0.8} />
      <Line p={p} d="M182 60 a 52 52 0 0 0 -52 -52" from={0.75} to={0.9} />
      <Appear p={p} at={0.85}>
        <text x="58" y="182" stroke="none" fill="currentColor" className={label}>mqtt · live</text>
      </Appear>
    </svg>
  );
}

export function WebIcon({ p }: P) {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" {...svg}>
      <Line p={p} d="M24 40 h152 v120 h-152 Z" from={0} to={0.35} />
      <Line p={p} d="M24 60 h152" from={0.2} to={0.4} />
      <Line p={p} d="M36 50 h0.1 M46 50 h0.1 M56 50 h0.1" from={0.3} to={0.4} strokeWidth={4} />
      <Line p={p} d="M38 76 h56 v40 h-56 Z" from={0.4} to={0.6} />
      <Line p={p} d="M106 76 h56 M106 90 h44 M106 104 h50" from={0.5} to={0.7} />
      <Line p={p} d="M38 130 l20 -8 l18 6 l22 -14 l20 10 l22 -12 l22 6" from={0.6} to={0.85} />
      <Line p={p} d="M150 118 l0 26 l7 -6 l5 11 l4 -2 l-5 -11 l9 -1 Z" from={0.8} to={0.95} />
    </svg>
  );
}

/* ---------------------------------------------------------------- projects */

/** NADI: the crowded route to one temple fades, and a quieter one is drawn across the island. */
export function NadiArt({ p }: P) {
  const oldRoute = useTransform(p, [0.4, 0.6], [1, 0.15]);
  const pulse = useTransform(p, [0.2, 0.45], [0, 1]);
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" {...svg}>
      <Line
        p={p}
        from={0}
        to={0.35}
        d="M40 150 C 70 120, 120 110, 170 118 C 220 126, 260 100, 310 104 C 360 108, 410 120, 440 150 C 420 175, 380 180, 350 196 C 320 214, 300 250, 262 262 C 230 272, 214 300, 196 312 C 176 296, 168 268, 150 246 C 126 216, 80 204, 56 184 C 44 174, 36 162, 40 150 Z"
      />
      {/* the busy destination, ringed */}
      <motion.g style={{ opacity: pulse }}>
        <circle cx="132" cy="214" r="5" fill="currentColor" stroke="none" />
        <circle cx="132" cy="214" r="14" strokeDasharray="3 4" />
        <circle cx="132" cy="214" r="24" strokeDasharray="2 6" opacity={0.6} />
        <text x="96" y="246" stroke="none" fill="currentColor" className={label}>crowded</text>
      </motion.g>
      <Appear p={p} at={0.2}>
        <circle cx="214" cy="272" r="5" fill="currentColor" stroke="none" />
        <text x="226" y="290" stroke="none" fill="currentColor" className={label}>arrival</text>
        <circle cx="300" cy="160" r="5" fill="currentColor" stroke="none" />
        <circle cx="372" cy="150" r="5" fill="currentColor" stroke="none" />
      </Appear>
      <motion.path d="M214 272 C 190 250, 160 236, 132 214" strokeDasharray="5 6" style={{ opacity: oldRoute }} />
      <Line p={p} from={0.45} to={0.85} strokeWidth={2.4} d="M214 272 C 240 230, 270 190, 300 160 S 350 146, 372 150" />
      <Appear p={p} at={0.55}>
        <text x="250" y="140" stroke="none" fill="currentColor" className={label}>reroute</text>
      </Appear>
      <Appear p={p} at={0.7}>
        <text x="344" y="130" stroke="none" fill="currentColor" className={label}>reschedule</text>
      </Appear>
      <Appear p={p} at={0.85}>
        <text x="40" y="60" stroke="none" fill="currentColor" className={label}>keep · reroute · reschedule · reorder · replace</text>
      </Appear>
    </svg>
  );
}

/** COASTHER: rooms of a boarding house, their meters counting, readings travelling over MQTT to a dashboard. */
export function CoastherArt({ p }: P) {
  const kwh = useTransform(p, [0.3, 1], [0, 12.4]);
  const kwhText = useTransform(kwh, (v) => `${v.toFixed(1)} kWh`);
  const litres = useTransform(p, [0.3, 1], [0, 186]);
  const litresText = useTransform(litres, (v) => `${Math.round(v)} L`);
  const flow = useTransform(p, [0, 1], [0, -90]);
  const bars = [0.55, 0.62, 0.7, 0.78];
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" {...svg}>
      <Line p={p} from={0} to={0.3} d="M30 60 h250 v240 h-250 Z" />
      <Line p={p} from={0.15} to={0.35} d="M30 180 h250 M155 60 v240" />
      <Line p={p} from={0.25} to={0.4} d="M110 180 v-10 M200 180 v10 M155 120 h-8" />
      {/* meters */}
      <Appear p={p} at={0.3}>
        <rect x="50" y="80" width="80" height="40" rx="4" />
        <path d="M66 92 l-6 10 h8 l-6 10" />
        <rect x="175" y="80" width="80" height="40" rx="4" />
        <path d="M194 92 c -6 8, -6 14, 0 16 c 6 -2, 6 -8, 0 -16 Z" />
      </Appear>
      <motion.text x="74" y="106" stroke="none" fill="currentColor" className="font-headline text-[11px] font-bold">
        {kwhText}
      </motion.text>
      <motion.text x="206" y="106" stroke="none" fill="currentColor" className="font-headline text-[11px] font-bold">
        {litresText}
      </motion.text>
      {/* readings on their way to the broker and on to the dashboard */}
      <motion.path d="M255 100 C 300 100, 320 90, 360 90" strokeDasharray="4 6" style={{ strokeDashoffset: flow }} />
      <motion.path d="M130 240 C 250 250, 320 160, 360 110" strokeDasharray="4 6" style={{ strokeDashoffset: flow }} />
      <Appear p={p} at={0.35}>
        <circle cx="386" cy="96" r="24" />
        <text x="370" y="100" stroke="none" fill="currentColor" className={label}>mqtt</text>
      </Appear>
      <Line p={p} from={0.45} to={0.6} d="M386 120 v40" strokeDasharray="4 6" />
      <Line p={p} from={0.5} to={0.65} d="M320 170 h132 v110 h-132 Z" />
      {bars.map((at, i) => (
        <Bar key={i} p={p} at={at} x={338 + i * 26} h={30 + i * 14} />
      ))}
      <Appear p={p} at={0.6}>
        <text x="320" y="300" stroke="none" fill="currentColor" className={label}>dashboard</text>
      </Appear>
    </svg>
  );
}

function Bar({ p, at, x, h }: P & { at: number; x: number; h: number }) {
  const height = useTransform(p, [at, at + 0.12], [0, h]);
  const y = useTransform(height, (v) => 268 - v);
  return <motion.rect x={x} width="14" style={{ y, height }} />;
}

/** SIGMA: cars queue at a crossing, the camera boxes each one, and the green phase stretches to clear them. */
export function SigmaArt({ p }: P) {
  const green = useTransform(p, [0.55, 0.9], [24, 96]);
  const seconds = useTransform(p, [0.55, 0.9], [0, 18]);
  const secondsText = useTransform(seconds, (v) => `green +${Math.round(v)}s`);
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" {...svg}>
      <Line p={p} from={0} to={0.3} d="M0 150 H200 M280 150 H480 M0 220 H200 M280 220 H480" />
      <Line p={p} from={0.1} to={0.35} d="M200 0 V150 M280 0 V150 M200 220 V360 M280 220 V360" />
      <Line p={p} from={0.2} to={0.4} d="M10 185 H190 M290 185 H470 M240 10 V140 M240 230 V350" strokeDasharray="10 10" opacity={0.5} />
      <Line p={p} from={0.25} to={0.4} d="M196 154 V216" strokeWidth={3} />
      {[0, 1, 2].map((i) => (
        <Car key={i} p={p} i={i} />
      ))}
      {/* the signal */}
      <Appear p={p} at={0.35}>
        <rect x="304" y="60" width="26" height="70" rx="6" />
        <circle cx="317" cy="76" r="6" />
        <circle cx="317" cy="95" r="6" />
        <circle cx="317" cy="114" r="6" fill="currentColor" />
      </Appear>
      <motion.rect x="350" y="102" height="12" rx="2" fill="currentColor" stroke="none" style={{ width: green }} />
      <motion.text x="350" y="94" stroke="none" fill="currentColor" className={label}>
        {secondsText}
      </motion.text>
    </svg>
  );
}

function Car({ p, i }: P & { i: number }) {
  // each car slides into the queue, the nearest first, then the camera boxes it
  const x = useTransform(p, [0.1 + i * 0.08, 0.35 + i * 0.08], [-120, 0]);
  const box = useTransform(p, [0.4 + i * 0.06, 0.48 + i * 0.06], [0, 1]);
  const left = 140 - i * 58;
  return (
    <motion.g style={{ x }}>
      <rect x={left} y="190" width="44" height="22" rx="5" />
      <circle cx={left + 10} cy="214" r="3" fill="currentColor" stroke="none" />
      <circle cx={left + 34} cy="214" r="3" fill="currentColor" stroke="none" />
      <motion.g style={{ opacity: box }}>
        <rect x={left - 6} y="180" width="56" height="40" strokeDasharray="4 3" />
        <text x={left - 6} y="174" stroke="none" fill="currentColor" className={label}>
          {`car .${93 - i * 4}`}
        </text>
      </motion.g>
    </motion.g>
  );
}

/** AgriSense: a greenhouse, plants growing, a humidity gauge settling and its history drawn. */
export function AgriArt({ p }: P) {
  const needle = useTransform(p, [0.35, 0.8], [-80, 35]);
  const rh = useTransform(p, [0.35, 0.8], [0, 68]);
  const rhText = useTransform(rh, (v) => `RH ${Math.round(v)}%`);
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" {...svg}>
      <Line p={p} from={0} to={0.35} d="M40 300 V170 Q 150 60 260 170 V300 Z" />
      <Line p={p} from={0.15} to={0.4} d="M150 300 V100 M95 300 V130 M205 300 V130 M40 300 H260" />
      {[70, 120, 175, 225].map((x, i) => (
        <Plant key={x} p={p} x={x} at={0.25 + i * 0.07} />
      ))}
      <Appear p={p} at={0.3}>
        <path d="M120 200 v-26 M120 174 a 6 6 0 1 1 0.1 0" />
        <path d="M110 166 a 14 14 0 0 1 20 0 M104 160 a 22 22 0 0 1 32 0" opacity={0.6} />
      </Appear>
      {/* gauge */}
      <Line p={p} from={0.25} to={0.45} d="M310 120 A 70 70 0 0 1 450 120" />
      <motion.g style={{ rotate: needle, originX: "380px", originY: "120px" }}>
        <path d="M380 120 L380 66" strokeWidth={2.4} />
      </motion.g>
      <circle cx="380" cy="120" r="4" fill="currentColor" stroke="none" />
      <motion.text x="350" y="146" stroke="none" fill="currentColor" className="font-headline text-[12px] font-bold">
        {rhText}
      </motion.text>
      {/* history */}
      <Line p={p} from={0.45} to={0.55} d="M300 300 H460 M300 300 V200" />
      <Line p={p} from={0.55} to={1} d="M300 270 L324 262 L348 276 L372 244 L396 252 L420 222 L444 230 L460 214" strokeWidth={2.2} />
    </svg>
  );
}

function Plant({ p, x, at }: P & { x: number; at: number }) {
  const scaleY = useTransform(p, [at, at + 0.2], [0, 1]);
  return (
    <motion.g style={{ scaleY, originY: "300px", originX: `${x}px` }}>
      <path d={`M${x} 300 V250 M${x} 268 q -14 -4 -16 -18 q 14 2 16 18 M${x} 258 q 14 -4 16 -18 q -14 2 -16 18`} />
    </motion.g>
  );
}

/* ---------------------------------------------------------------- research */

// A fixed pseudo-random sequence, so the server and the browser draw the same picture.
// Integer arithmetic only: Math.sin can differ in its last digits between the server and the browser.
const rand = (i: number) => {
  let x = Math.imul(i + 1, 2654435761) >>> 0;
  x = Math.imul(x ^ (x >>> 15), 2246822519) >>> 0;
  return ((x ^ (x >>> 13)) >>> 0) / 4294967296;
};

const WAVE = Array.from({ length: 121 }, (_, i) => {
  const t = i / 120;
  const env = Math.sin(Math.PI * t) * 0.85 + 0.15;
  const y = 70 + env * 42 * (Math.sin(t * 58) * 0.6 + Math.sin(t * 23 + 1) * 0.4);
  return `${i === 0 ? "M" : "L"}${(30 + t * 420).toFixed(1)} ${y.toFixed(1)}`;
}).join(" ");

const COLS = 24;
const ROWS = 9;
const CLUSTERS = [
  { x: 120, y: 290, name: "koplo" },
  { x: 240, y: 250, name: "klasik" },
  { x: 360, y: 295, name: "pop" },
];

/** A dangdut recording becomes a spectrogram of MFCC bands, and the frames settle into sub-genre clusters. */
export function ResearchArt({ p }: P) {
  const wave = useTransform(p, [0.0, 0.25], [0, 1]);
  const waveFade = useTransform(p, [0.55, 0.7], [1, 0.25]);
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" {...svg}>
      <motion.g style={{ opacity: waveFade }}>
        <motion.path d={WAVE} style={{ pathLength: wave }} />
        <Appear p={p} at={0.05}>
          <text x="30" y="22" stroke="none" fill="currentColor" className={label}>audio · 730 samples</text>
        </Appear>
      </motion.g>
      {Array.from({ length: COLS }, (_, c) => (
        <SpectroColumn key={c} p={p} c={c} />
      ))}
      <Appear p={p} at={0.32}>
        <text x="30" y="132" stroke="none" fill="currentColor" className={label}>13 mfcc</text>
      </Appear>
      {CLUSTERS.map((k, i) => (
        <Appear key={k.name} p={p} at={0.82 + i * 0.03}>
          <circle cx={k.x} cy={k.y} r="34" strokeDasharray="3 5" />
          <text x={k.x - 22} y={k.y + 52} stroke="none" fill="currentColor" className={label}>{k.name}</text>
        </Appear>
      ))}
      {Array.from({ length: 30 }, (_, i) => (
        <Frame key={i} p={p} i={i} />
      ))}
      <Appear p={p} at={0.9}>
        <text x="300" y="200" stroke="none" fill="currentColor" className="font-headline text-[12px] font-bold">hybrid k-nn · 98.90%</text>
      </Appear>
    </svg>
  );
}

function SpectroColumn({ p, c }: P & { c: number }) {
  const opacity = useTransform(p, [0.28 + c * 0.012, 0.32 + c * 0.012, 0.62, 0.72], [0, 1, 1, 0.12]);
  const w = 420 / COLS;
  return (
    <motion.g style={{ opacity }}>
      {Array.from({ length: ROWS }, (_, r) => (
        <rect
          key={r}
          x={30 + c * w + 1}
          y={140 + r * 10}
          width={w - 2}
          height="8"
          stroke="none"
          fill="currentColor"
          opacity={Math.round((0.08 + 0.8 * rand(c * ROWS + r) * (1 - r / (ROWS * 1.4))) * 1000) / 1000}
        />
      ))}
    </motion.g>
  );
}

function Frame({ p, i }: P & { i: number }) {
  // each frame leaves its column of the spectrogram and joins its cluster
  const k = CLUSTERS[i % 3];
  const from = { x: 30 + ((i * 7) % COLS) * (420 / COLS) + 8, y: 140 + (i % ROWS) * 10 + 4 };
  const to = { x: k.x + (rand(i + 99) - 0.5) * 44, y: k.y + (rand(i + 7) - 0.5) * 40 };
  const x = useTransform(p, [0.62, 0.86], [from.x, to.x]);
  const y = useTransform(p, [0.62, 0.86], [from.y, to.y]);
  const opacity = useTransform(p, [0.6, 0.64], [0, 1]);
  return <motion.circle r="3.2" fill="currentColor" stroke="none" style={{ cx: x, cy: y, opacity }} />;
}

/* ---------------------------------------------------------------- rocket */

/** The hero's rocket, used for the launch and the landing. */
export function Rocket({ flame = true }: { flame?: boolean }) {
  return (
    <svg viewBox="0 0 24 44" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" className="block w-full">
      <path d="M12 2c4 4 5.5 9 5.5 15v8h-11v-8C6.5 11 8 6 12 2z" />
      <circle cx="12" cy="13" r="2.2" />
      <path d="M6.5 19l-3.5 5v4l3.5-3M17.5 19l3.5 5v4l-3.5-3" />
      {flame && <path className="hero-flame" d="M9.5 29c0 3 1 6 2.5 10 1.5-4 2.5-7 2.5-10" />}
    </svg>
  );
}
