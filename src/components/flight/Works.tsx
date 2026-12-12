"use client";

import { useEffect, useRef, type ComponentType } from "react";
import { AnimatePresence, motion, useMotionTemplate, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { artifacts, type Artifact } from "@/data/artifacts";
import { translations } from "@/translations";
import Pinned from "./Pinned";
import { AgriArt, CoastherArt, NadiArt, SigmaArt } from "./Illustrations";
import { useCentered } from "./style";

type Lang = "id" | "en";
type Art = ComponentType<{ p: MotionValue<number> }>;

const PROJECTS: { id: string; Art: Art }[] = [
  { id: "nadi", Art: NadiArt },
  { id: "coasther", Art: CoastherArt },
  { id: "sigma", Art: SigmaArt },
  { id: "agrisense-mob", Art: AgriArt },
];

export const pad = (n: number) => String(n).padStart(2, "0");
export const eyebrow = "font-headline text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500";

const splitTitle = (title: string) => {
  const [name, ...rest] = title.split(/:\s|\s\(|\s-\s/);
  return { name, subtitle: rest.join(" ").replace(/\)$/, "") };
};

/** The scene progress at which page k (0 is the title page) fills the screen. */
const pageAt = (k: number, pages: number) => 0.04 + (0.92 * k) / pages;

/**
 * 03 · Selected works: one page of its own that the reader scrolls through sideways, on every screen.
 * It opens on a title page, then one project per screen, each drawing itself as it slides in.
 */
export default function Works({ lang, onOpen }: { lang: Lang; onOpen: (a: Artifact) => void }) {
  const reduce = useReducedMotion();
  const items = PROJECTS.map(({ id, Art }) => ({ a: artifacts.find((x) => x.id === id)!, Art }));
  return (
    <Pinned id="work" screens={items.length + 1.5} beats={[0, ...items].map((_, k) => pageAt(k, items.length))}>
      {(p) =>
        reduce ? (
          <div className="px-6 py-24 md:px-14 lg:px-20">
            <TitlePage lang={lang} still />
            <div className="mt-16 grid gap-24">
              {items.map(({ a, Art }, i) => (
                <Panel key={a.id} a={a} Art={Art} i={i} n={items.length} p={p} lang={lang} onOpen={onOpen} still />
              ))}
            </div>
          </div>
        ) : (
          <Track p={p} items={items} lang={lang} onOpen={onOpen} />
        )
      }
    </Pinned>
  );
}

function Track({ p, items, lang, onOpen }: { p: MotionValue<number>; items: { a: Artifact; Art: Art }[]; lang: Lang; onOpen: (a: Artifact) => void }) {
  const pages = items.length; // after the title page
  const x = useTransform(p, [0.04, 0.96], ["0vw", `-${pages * 100}vw`]);
  const bar = useTransform(p, [0.04, 0.96], [0, 1]);
  return (
    <div className="relative h-full">
      {useCentered() && <Drift p={p} pages={pages} />}
      <motion.div style={{ x }} className="relative flex h-full">
        <div className="h-full w-screen shrink-0">
          <TitlePage lang={lang} />
        </div>
        {items.map((it, i) => {
          // a page is drawn while it slides in, from a quarter screen before it arrives
          const at = pageAt(i + 1, pages);
          return (
            <PanelSlot key={it.a.id} p={p} from={at - 0.92 / pages + 0.04} to={at}>
              {(local) => <Panel {...it} i={i} n={items.length} p={local} lang={lang} onOpen={onOpen} />}
            </PanelSlot>
          );
        })}
      </motion.div>
      <div className="absolute bottom-6 left-6 right-6 h-px bg-neutral-300 md:left-14 md:right-24 lg:left-20">
        <motion.div className="h-px origin-left bg-[var(--fa)]" style={{ scaleX: bar }} />
      </div>
    </div>
  );
}

/**
 * A burgundy light behind the gallery. It rests in a different corner on every page and slides to the
 * next one as the reader turns the page, so the colour travels with the work from the title to the last project.
 */
const SPOTS: [number, number][] = [
  [82, 22], // title
  [18, 78], // nadi
  [80, 80], // coasther
  [22, 20], // sigma
  [62, 48], // agrisense
];
function Drift({ p, pages }: { p: MotionValue<number>; pages: number }) {
  // each page sits still for a moment around its centre, the light moves while the page slides
  const stops: number[] = [];
  const xs: number[] = [];
  const ys: number[] = [];
  for (let k = 0; k <= pages; k++) {
    const at = pageAt(k, pages);
    const [sx, sy] = SPOTS[k % SPOTS.length];
    for (const t of [at - 0.04, at + 0.04]) {
      if (t < 0 || t > 1 || (stops.length && t <= stops[stops.length - 1])) continue;
      stops.push(t);
      xs.push(sx);
      ys.push(sy);
    }
  }
  const gx = useTransform(p, stops, xs);
  const gy = useTransform(p, stops, ys);
  const glow = useMotionTemplate`radial-gradient(55% 65% at ${gx}% ${gy}%, rgba(122, 8, 36, 0.55), rgba(50, 0, 12, 0.25) 45%, transparent 75%)`;
  return <motion.div aria-hidden style={{ background: glow }} className="pointer-events-none absolute inset-0" />;
}

function PanelSlot({ p, from, to, children }: { p: MotionValue<number>; from: number; to: number; children: (local: MotionValue<number>) => React.ReactNode }) {
  const local = useTransform(p, [from, to], [0, 1]);
  return <div className="h-full w-screen shrink-0">{children(local)}</div>;
}

function TitlePage({ lang, still }: { lang: Lang; still?: boolean }) {
  const t = translations[lang];
  const c = useCentered();
  return (
    <div className={`flex flex-col justify-center px-6 md:px-14 lg:px-20 ${still ? "" : "h-full"} ${c ? "items-center text-center" : ""}`}>
      <p className={eyebrow}>03 · {lang === "en" ? "Selected works" : "Karya pilihan"}</p>
      <h2 className="mt-6 font-headline text-[18vw] font-extrabold leading-[0.85] tracking-[-0.06em] md:text-[11vw]">
        Selected
        <br />
        <span className="text-[var(--fs)]">Works</span>
      </h2>
      <p className={`mt-8 max-w-md text-base leading-relaxed text-neutral-600 md:text-lg ${c ? "mx-auto" : ""}`}>{t.portfolio.intro}</p>
      {!still && (
        <p className={`${eyebrow} mt-10 inline-flex items-center gap-2 text-[var(--fa)]`}>
          {lang === "en" ? "Keep scrolling" : "Terus scroll"} <ArrowRight size={14} />
        </p>
      )}
    </div>
  );
}

function Panel({
  a,
  Art,
  i,
  n,
  p,
  lang,
  onOpen,
  still,
}: {
  a: Artifact;
  Art: Art;
  i: number;
  n: number;
  p: MotionValue<number>;
  lang: Lang;
  onOpen: (a: Artifact) => void;
  still?: boolean;
}) {
  const { name, subtitle } = splitTitle(a.title[lang]);
  return (
    <article
      className={`grid content-center gap-5 px-6 pt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-center md:gap-12 md:px-14 md:pr-24 md:pt-16 lg:px-20 lg:pr-28 ${
        still ? "" : "h-full"
      }`}
    >
      <div className="mx-auto aspect-[4/3] h-auto w-full max-h-[32svh] max-w-[40rem] md:order-2 md:max-h-none">
        <Art p={p} />
      </div>
      <div className="md:order-1">
        <p className={eyebrow}>
          {pad(i + 1)} / {pad(n)} · {a.role[lang]}
        </p>
        <h3 className="mt-3 font-headline text-[2.6rem] font-extrabold leading-[0.9] tracking-[-0.06em] md:mt-4 md:text-7xl">{name}</h3>
        {subtitle && <p className="mt-2 font-headline text-sm font-bold tracking-[-0.01em] text-neutral-500 md:text-lg">{subtitle}</p>}
        <p className="mt-4 line-clamp-3 max-w-xl text-sm leading-relaxed text-neutral-600 md:mt-6 md:line-clamp-5 md:text-base">
          {a.description[lang]}
        </p>
        {a.techStack && (
          <ul className="mt-4 flex max-w-xl flex-wrap gap-1.5 md:mt-6 md:gap-2">
            {a.techStack.slice(0, 6).map((s, k) => (
              <li
                key={s}
                className={`border border-neutral-300 px-2 py-0.5 font-headline text-[10px] font-bold uppercase tracking-[0.1em] text-neutral-600 md:px-2.5 md:py-1 md:text-[11px] ${
                  k > 3 ? "hidden md:block" : ""
                }`}
              >
                {s}
              </li>
            ))}
          </ul>
        )}
        <button
          onClick={() => onOpen(a)}
          className="mt-4 inline-flex h-11 items-center gap-2 font-headline text-xs font-bold uppercase tracking-[0.14em] underline-offset-4 hover:underline md:mt-6"
        >
          {lang === "en" ? "Read the case" : "Baca kasusnya"} <ArrowRight size={14} />
        </button>
      </div>
    </article>
  );
}

/* ---------------------------------------------------------------- the case */

const REFLECTION: Record<Lang, [keyof Artifact["reflection"]["en"], string][]> = {
  en: [
    ["what", "What I did"],
    ["soWhat", "What it taught me"],
    ["nowWhat", "What comes next"],
  ],
  id: [
    ["what", "Yang saya kerjakan"],
    ["soWhat", "Yang saya pelajari"],
    ["nowWhat", "Langkah berikutnya"],
  ],
};

/** The full case of one piece of work, over the page, so the reader never loses their place in the flight. */
export function CaseSheet({ a, lang, onClose }: { a: Artifact | null; lang: Lang; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!a) return;
    const back = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    close.current?.focus();
    return () => {
      document.documentElement.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      back?.focus();
    };
  }, [a, onClose]);

  return (
    <AnimatePresence>
      {a && (
        <motion.div
          key={a.id}
          className="fixed inset-0 z-50 flex justify-end bg-neutral-950/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={a.title[lang]}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-2xl overflow-y-auto overscroll-contain bg-[#f4f1ea] px-6 pb-16 pt-5 md:px-12"
          >
            <div className="sticky top-0 -mx-6 flex justify-end bg-[#f4f1ea] px-6 py-2 md:-mx-12 md:px-12">
              <button
                ref={close}
                onClick={onClose}
                aria-label={lang === "en" ? "Close" : "Tutup"}
                className="inline-flex h-11 w-11 items-center justify-center border border-neutral-950"
              >
                <X size={18} />
              </button>
            </div>
            <p className={`${eyebrow} mt-4`}>{a.role[lang]}</p>
            <h2 className="mt-4 font-headline text-4xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-5xl">{a.title[lang]}</h2>
            <p className="mt-6 text-base leading-relaxed text-neutral-700">{a.description[lang]}</p>
            {a.techStack && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {a.techStack.map((s) => (
                  <li key={s} className="border border-neutral-300 px-2.5 py-1 font-headline text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-600">
                    {s}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-10 grid gap-8 border-t border-neutral-300 pt-8">
              {REFLECTION[lang].map(([key, head]) => (
                <section key={key}>
                  <h3 className={eyebrow}>{head}</h3>
                  <p className="mt-3 text-base leading-relaxed text-neutral-700">{a.reflection[lang][key]}</p>
                </section>
              ))}
            </div>
            {!!a.links?.length && (
              <div className="mt-10 flex flex-wrap gap-3">
                {a.links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 bg-[var(--fa)] px-5 font-headline text-xs font-bold uppercase tracking-[0.14em] text-[#f4f1ea]"
                  >
                    {l.label} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
