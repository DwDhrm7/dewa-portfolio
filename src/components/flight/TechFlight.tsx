"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useTransform, useReducedMotion, type MotionValue } from "framer-motion";
import { ArrowLeft, ArrowRight, Download, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import type { Artifact } from "@/data/artifacts";
import { TransitionLink } from "@/components/RealmTransition";
import Pinned from "./Pinned";
import { IotIcon, Rocket, VisionIcon, WebIcon } from "./Illustrations";
import Works, { CaseSheet, pad } from "./Works";
import { FlightStyle, PALETTE, isDark, toneOf, useCentered, type FlightLook } from "./style";
import { Journey, Landing, Research, Toolkit } from "./Later";

type Lang = "id" | "en";

const SCENES: { id: string; label: Record<Lang, string> }[] = [
  { id: "launch", label: { id: "Peluncuran", en: "Launch" } },
  { id: "who", label: { id: "Siapa saya", en: "Who I am" } },
  { id: "focus", label: { id: "Fokus", en: "Focus" } },
  { id: "work", label: { id: "Karya", en: "Work" } },
  { id: "research", label: { id: "Riset", en: "Research" } },
  { id: "journey", label: { id: "Jejak", en: "Journey" } },
  { id: "toolkit", label: { id: "Perkakas", en: "Toolkit" } },
  { id: "contact", label: { id: "Pendaratan", en: "Landing" } },
];

const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

/**
 * The tech realm as one flight: no navbar, the reader only scrolls. Each scene holds the screen while its
 * contents move with the scroll, from the launch in the hero to the landing at the contact form.
 */
export default function TechFlight({ look = "live" }: { look?: FlightLook }) {
  const { language, toggleLanguage } = useLanguage();
  const lang = language as Lang;
  const t = translations[language];
  const active = useActiveScene();
  const [open, setOpen] = useState<Artifact | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const [cv, setCv] = useState<"hidden" | "shown" | "dismissed">("hidden");

  // Old links (/portfolio, /contact, ...) arrive with a scene in the hash. The browser jumps there before the
  // fonts settle the page's height, so line up again once they have.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!SCENES.some((s) => s.id === id)) return;
    document.fonts.ready.then(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }));
  }, []);

  // the CV offer appears as the introduction finishes, and leaves once the reader is past the three focuses
  useEffect(() => {
    if (cv === "shown" && !["who", "focus"].includes(active)) setCv("hidden");
  }, [active, cv]);

  return (
    <FlightStyle.Provider value={look}>
    <MotionConfig reducedMotion="user">
      <main style={PALETTE[look]} className="relative bg-[#f4f1ea] text-neutral-950 selection:bg-[var(--fa)] selection:text-[#f4f1ea]">
        <Chrome look={look} lang={lang} active={active} gatewayLabel={t.gateway.loadingGateway} onLanguage={toggleLanguage} />
        <Launch lang={lang} />
        <Who label={t.about.introLabel} text={t.about.philosophyDescription} onEnd={() => setCv((c) => (c === "hidden" ? "shown" : c))} />
        <Focus specialties={t.techPage.specialties} lang={lang} />
        <Works lang={lang} onOpen={setOpen} />
        <Research lang={lang} onOpen={setOpen} />
        <Journey lang={lang} />
        <Toolkit lang={lang} />
        <Landing lang={lang} gatewayLabel={t.gateway.loadingGateway} />
        <CvOffer lang={lang} shown={cv === "shown"} onClose={() => setCv("dismissed")} />
        <CaseSheet a={open} lang={lang} onClose={close} />
      </main>
    </MotionConfig>
    </FlightStyle.Provider>
  );
}

/* ---------------------------------------------------------------- cv offer */

function CvOffer({ lang, shown, onClose }: { lang: Lang; shown: boolean; onClose: () => void }) {
  const t = translations[lang];
  const other: Lang = lang === "en" ? "id" : "en";
  return (
    <AnimatePresence>
      {shown && (
        <motion.aside
          role="dialog"
          aria-label={t.hero.downloadCV}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: "tween", duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
          className="fixed inset-x-4 bottom-4 z-50 border border-[var(--fa)] bg-[#f4f1ea] p-5 shadow-[6px_6px_0_var(--fa)] md:inset-x-auto md:bottom-8 md:right-24 md:w-[22rem]"
        >
          <button
            onClick={onClose}
            aria-label={lang === "en" ? "Close" : "Tutup"}
            className="absolute right-1 top-1 inline-flex h-11 w-11 items-center justify-center text-neutral-500 hover:text-neutral-950"
          >
            <X size={16} />
          </button>
          <div className="flex gap-4">
            <div className="w-6 shrink-0 pt-1">
              <Rocket flame={false} />
            </div>
            <div>
              <p className="font-headline text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">CV · PDF</p>
              <p className="mt-2 pr-6 font-headline text-lg font-bold leading-snug tracking-[-0.02em]">
                {lang === "en" ? "Want the whole flight log on one page?" : "Mau lihat semuanya dalam satu halaman?"}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={`/CV-dewa-dharma-${lang}.pdf`}
                  download
                  onClick={onClose}
                  className="inline-flex h-11 items-center gap-2 bg-[var(--fa)] px-4 font-headline text-xs font-bold uppercase tracking-[0.14em] text-[#f4f1ea]"
                >
                  <Download size={14} /> {t.hero.downloadCV}
                </a>
                <a
                  href={`/CV-dewa-dharma-${other}.pdf`}
                  download
                  onClick={onClose}
                  className="inline-flex h-11 items-center font-headline text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500 underline-offset-4 hover:text-neutral-950 hover:underline"
                >
                  {other === "en" ? "English" : "Bahasa Indonesia"}
                </a>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

/* ---------------------------------------------------------------- chrome */

function Chrome({ look, lang, active, gatewayLabel, onLanguage }: { look: FlightLook; lang: Lang; active: string; gatewayLabel: string; onLanguage: () => void }) {
  // over a dark scene the corners and the rail turn light; on phones the bar takes the scene's ground
  const tone = toneOf(look, active);
  const dark = look === "live" ? active === "toolkit" : isDark(tone);
  const ground = tone === "black" ? "#0e0b0b" : look === "live" ? "#0a0a0a" : "#32000C";
  const quiet = dark ? "text-[#f4f1ea]/60 hover:text-[#f4f1ea]" : "text-neutral-500 hover:text-neutral-950";
  return (
    <>
      <div className={`pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-2 backdrop-blur-sm transition-colors md:bg-transparent md:px-10 md:py-6 md:backdrop-blur-none ${dark ? "bg-[var(--bar)] text-[#f4f1ea]" : "bg-[#f4f1ea]/90"}`}
        style={{ ["--bar" as string]: ground }}
      >
        <span className="pointer-events-auto font-headline text-sm font-extrabold tracking-[-0.02em]">Dewa Dharma</span>
        <div className="pointer-events-auto flex items-center gap-1 font-headline text-xs font-bold uppercase tracking-[0.14em]">
          <TransitionLink
            href="/"
            to="gateway"
            title="Dewa Dharma"
            label={gatewayLabel}
            className={`inline-flex h-11 w-11 items-center justify-center transition ${quiet}`}
          >
            <ArrowLeft size={16} aria-hidden />
            <span className="sr-only">{lang === "en" ? "Back to the gateway" : "Kembali ke gerbang"}</span>
          </TransitionLink>
          <button
            onClick={onLanguage}
            className={`inline-flex h-11 min-w-11 items-center justify-center px-2 transition ${quiet}`}
            aria-label="Toggle language"
          >
            {lang.toUpperCase()}
          </button>
        </div>
      </div>

      <nav
        aria-label={lang === "en" ? "Scenes" : "Adegan"}
        className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 md:block"
      >
        <ol className="flex flex-col items-end gap-1">
          {SCENES.map((s, i) => {
            const on = active === s.id;
            return (
              <li key={s.id}>
                <button
                  onClick={() => jump(s.id)}
                  aria-current={on ? "step" : undefined}
                  className="group flex h-8 items-center gap-3"
                >
                  <span
                    className={`hidden font-headline text-[11px] font-bold uppercase tracking-[0.16em] transition md:inline ${
                      on ? (dark ? "text-[#f4f1ea]" : "text-[var(--fa)]") : dark ? "text-[#f4f1ea]/60" : "text-neutral-400"
                    } opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 ${""
                    }`}
                  >
                    {pad(i)} {s.label[lang]}
                  </span>
                  <span
                    className={`block h-px transition-all ${on ? `w-8 ${dark ? "bg-[#f4f1ea]" : "bg-[var(--fa)]"}` : `w-4 ${dark ? "bg-[#f4f1ea]/50" : "bg-neutral-400 group-hover:bg-neutral-700"}`}`}
                  />
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

/** The scene whose span holds the middle of the screen. */
function useActiveScene() {
  const [active, setActive] = useState(SCENES[0].id);
  useEffect(() => {
    const update = () => {
      const mid = window.innerHeight / 2;
      for (const s of SCENES) {
        const r = document.getElementById(s.id)?.getBoundingClientRect();
        if (r && r.top <= mid && r.bottom > mid) return setActive(s.id);
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return active;
}

/* ---------------------------------------------------------------- 00 launch */

function Launch({ lang }: { lang: Lang }) {
  const t = translations[lang];
  return (
    <Pinned id="launch" screens={2.2}>
      {(p) => <LaunchScene p={p} t={t} />}
    </Pinned>
  );
}

function LaunchScene({ p, t }: { p: MotionValue<number>; t: (typeof translations)["en"] }) {
  const left = useTransform(p, [0.15, 0.7], ["0vw", "-30vw"]);
  const right = useTransform(p, [0.15, 0.7], ["0vw", "30vw"]);
  const title = useTransform(p, [0.3, 0.7], [1, 0]);
  const quiet = useTransform(p, [0, 0.2], [1, 0]);
  const rocketY = useTransform(p, [0.1, 0.95], ["0svh", "-120svh"]);
  const trail = useTransform(p, [0.1, 0.95], [0, 1]);
  const c = useCentered();
  return (
    <div className={`relative flex h-full flex-col justify-center px-6 md:px-14 lg:px-20 ${c ? "items-center text-center" : ""}`}>
      <h1 className="font-headline text-[13vw] font-extrabold leading-[0.9] tracking-[-0.06em] md:text-[8.5vw]">
        <motion.span className="block" style={{ x: left, opacity: title }}>
          {t.techPage.titleLine1}
        </motion.span>
        <motion.span className="block text-[var(--fs)]" style={{ x: right, opacity: title }}>
          {t.techPage.titleLine2}
        </motion.span>
      </h1>
      <motion.div style={{ opacity: quiet }} className={`mt-8 max-w-xl ${c ? "mx-auto" : ""}`}>
        <p className="text-base leading-relaxed text-neutral-600 md:text-lg">{t.hero.tagline}</p>
        <div className={`mt-6 flex flex-wrap gap-3 font-headline text-xs font-bold uppercase tracking-[0.14em] ${c ? "justify-center" : ""}`}>
          <button onClick={() => jump("work")} className="inline-flex h-11 items-center gap-2 bg-[var(--fa)] px-5 uppercase text-[#f4f1ea]">
            {t === translations.en ? "Selected works" : "Karya pilihan"} <ArrowRight size={14} />
          </button>
          <button onClick={() => jump("contact")} className="inline-flex h-11 items-center gap-2 border border-[var(--fa)] px-5 uppercase text-[var(--fa)]">
            {t.techPage.collaborate} <ArrowRight size={14} />
          </button>
        </div>
      </motion.div>

      {/* the rocket from the old hero, leaving the page and drawing its trail */}
      <motion.div
        aria-hidden
        style={{ y: rocketY }}
        className="pointer-events-none absolute bottom-[-6rem] right-[10vw] w-10 md:right-[7vw] md:w-14"
      >
        <Rocket />
        <svg viewBox="0 0 2 400" className="mx-auto h-[60svh] w-[2px]" preserveAspectRatio="none">
          <motion.path d="M1 0 V400" stroke="currentColor" strokeWidth={2} strokeDasharray="2 6" style={{ pathLength: trail }} />
        </svg>
      </motion.div>

      {c && <Badge p={p} />}

      <motion.p
        style={{ opacity: quiet }}
        className={`absolute bottom-8 font-headline text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500 ${c ? "inset-x-0 text-center" : "left-6 md:left-14 lg:left-20"}`}
      >
        {t === translations.en ? "Scroll to launch ↓" : "Scroll untuk meluncur ↓"}
      </motion.p>
    </div>
  );
}

/** A ring of type that turns as the reader scrolls the launch. */
function Badge({ p }: { p: MotionValue<number> }) {
  const rotate = useTransform(p, [0, 1], [0, 300]);
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 200 200"
      style={{ rotate }}
      className="pointer-events-none absolute bottom-[12svh] left-[6vw] hidden h-36 w-36 md:block lg:h-44 lg:w-44"
    >
      <defs>
        <path id="badge-ring" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <text fill="currentColor" className="font-headline text-[15px] font-bold uppercase" letterSpacing="5">
        <textPath href="#badge-ring">Dewa Dharma · Tech Realm · Bali · 2026 ·</textPath>
      </text>
      <path d="M100 82 v36 M86 104 l14 14 14 -14" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </motion.svg>
  );
}

/* ---------------------------------------------------------------- 01 who */

function Who({ label, text, onEnd }: { label: string; text: string; onEnd: () => void }) {
  const words = text.split(/\s+/);
  const c = useCentered();
  return (
    <Pinned id="who" screens={2.5}>
      {(p) => (
        <div className={`flex h-full flex-col justify-center px-6 md:px-14 lg:px-20 ${c ? "items-center text-center" : ""}`}>
          <p className="mb-8 font-headline text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">01 · {label}</p>
          <p className="max-w-5xl text-balance font-headline text-[1.7rem] font-bold leading-[1.2] tracking-[-0.03em] md:text-5xl lg:text-[3.4rem]">
            {words.map((w, i) => (
              <Word key={i} p={p} from={0.05 + (0.8 * i) / words.length} to={0.05 + (0.8 * (i + 1)) / words.length}>
                {w}
              </Word>
            ))}
          </p>
          <EndOf p={p} at={0.9} onEnd={onEnd} />
        </div>
      )}
    </Pinned>
  );
}

/** Calls `onEnd` once the scene's progress passes `at`. */
function EndOf({ p, at, onEnd }: { p: MotionValue<number>; at: number; onEnd: () => void }) {
  const reduce = useReducedMotion();
  useMotionValueEvent(p, "change", (v) => {
    if (!reduce && v >= at) onEnd();
  });
  return null;
}

function Word({ p, from, to, children }: { p: MotionValue<number>; from: number; to: number; children: string }) {
  const opacity = useTransform(p, [from, to], [0.12, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </>
  );
}

/* ---------------------------------------------------------------- 02 focus */

const ICONS = [VisionIcon, IotIcon, WebIcon];

function Focus({ specialties, lang }: { specialties: { title: string; body: string }[]; lang: Lang }) {
  const reduce = useReducedMotion();
  return (
    <Pinned id="focus" screens={3.5}>
      {(p) =>
        reduce ? (
          <div className="grid gap-16 px-6 py-24 md:px-14 lg:px-20">
            {specialties.map((s, i) => (
              <Specialty key={i} s={s} i={i} p={p} lang={lang} still />
            ))}
          </div>
        ) : (
          <div className="relative h-full">
            {specialties.map((s, i) => (
              <Specialty key={i} s={s} i={i} p={p} lang={lang} />
            ))}
          </div>
        )
      }
    </Pinned>
  );
}

function Specialty({
  s,
  i,
  p,
  lang,
  still,
}: {
  s: { title: string; body: string };
  i: number;
  p: MotionValue<number>;
  lang: Lang;
  still?: boolean;
}) {
  const n = 3;
  const start = i / n;
  const end = (i + 1) / n;
  // its own slice of the scene: fades in, draws, holds, fades out (the last one stays)
  const local = useTransform(p, [start, start + (end - start) * 0.7], [0, 1]);
  const opacity = useTransform(
    p,
    i === n - 1 ? [start - 0.02, start + 0.06] : [start - 0.02, start + 0.06, end - 0.06, end],
    i === n - 1 ? [0, 1] : [0, 1, 1, 0]
  );
  const y = useTransform(p, [start - 0.02, start + 0.08], [40, 0]);
  const first = useFirst(opacity, p);
  const Icon = ICONS[i];
  const c = useCentered();
  return (
    <motion.article
      style={still ? undefined : { opacity: i === 0 ? first : opacity, y: i === 0 ? 0 : y }}
      className={`${still ? "" : "absolute inset-0"} grid content-center items-center px-6 md:px-14 lg:px-20 ${
        c ? "justify-items-center gap-6 pt-14 text-center md:gap-8" : "gap-8 md:grid-cols-[1fr_minmax(0,28rem)] md:gap-16"
      }`}
    >
      <div className={c ? "order-2 flex flex-col items-center" : ""}>
        <p className="mb-6 font-headline text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
          02 · {lang === "en" ? "Focus" : "Fokus"} — {pad(i + 1)} / {pad(n)}
        </p>
        <h2 className="font-headline text-4xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-7xl">{s.title}</h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg">{s.body}</p>
      </div>
      <div className={`mx-auto aspect-square ${c ? "order-1 w-[min(48vw,13rem)] md:w-[min(30svh,16rem)]" : "w-[min(62vw,22rem)] md:w-full"}`}>
        <Icon p={local} />
      </div>
    </motion.article>
  );
}

/** The first specialty is already up when the scene arrives. */
function useFirst(opacity: MotionValue<number>, p: MotionValue<number>) {
  return useTransform([opacity, p] as MotionValue<number>[], ([o, v]: number[]) => (v < 0.1 ? 1 : o));
}

