"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";
import { artifacts } from "@/data/artifacts";
import { TransitionLink } from "@/components/RealmTransition";
import Pinned, { useIsDesktop } from "./Pinned";
import { AgriArt, CoastherArt, IotIcon, NadiArt, SigmaArt, VisionIcon, WebIcon } from "./Illustrations";

type Lang = "id" | "en";

const SCENES: { id: string; label: Record<Lang, string> }[] = [
  { id: "launch", label: { id: "Peluncuran", en: "Launch" } },
  { id: "who", label: { id: "Siapa saya", en: "Who I am" } },
  { id: "focus", label: { id: "Fokus", en: "Focus" } },
  { id: "work", label: { id: "Karya", en: "Work" } },
];

const PROJECTS: { id: string; Art: ComponentType<{ p: MotionValue<number> }> }[] = [
  { id: "nadi", Art: NadiArt },
  { id: "coasther", Art: CoastherArt },
  { id: "sigma", Art: SigmaArt },
  { id: "agrisense-mob", Art: AgriArt },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function TechFlight() {
  const { language, toggleLanguage } = useLanguage();
  const lang = language as Lang;
  const t = translations[language];

  return (
    <main className="relative bg-[#f4f1ea] text-neutral-950 selection:bg-neutral-950 selection:text-[#f4f1ea]">
      <Chrome lang={lang} gatewayLabel={t.gateway.loadingGateway} onLanguage={toggleLanguage} />
      <Launch lang={lang} />
      <Who label={t.about.introLabel} text={t.about.philosophyDescription} />
      <Focus specialties={t.techPage.specialties} lang={lang} />
      <Work lang={lang} />
      <Coda lang={lang} />
    </main>
  );
}

/* ---------------------------------------------------------------- chrome */

function Chrome({ lang, gatewayLabel, onLanguage }: { lang: Lang; gatewayLabel: string; onLanguage: () => void }) {
  const active = useActiveScene();
  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-[#f4f1ea]/90 px-5 py-2 backdrop-blur-sm md:bg-transparent md:px-10 md:py-6 md:backdrop-blur-none">
        <span className="pointer-events-auto font-headline text-sm font-extrabold tracking-[-0.02em]">Dewa Dharma</span>
        <div className="pointer-events-auto flex items-center gap-1 font-headline text-xs font-bold uppercase tracking-[0.14em]">
          <TransitionLink
            href="/"
            to="gateway"
            title="Dewa Dharma"
            label={gatewayLabel}
            className="inline-flex h-11 items-center gap-1.5 px-2 text-neutral-500 transition hover:text-neutral-950"
          >
            <ArrowLeft size={14} />
            {lang === "en" ? "Gateway" : "Gerbang"}
          </TransitionLink>
          <button
            onClick={onLanguage}
            className="inline-flex h-11 min-w-11 items-center justify-center px-2 text-neutral-500 transition hover:text-neutral-950"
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
                  onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" })}
                  aria-current={on ? "step" : undefined}
                  className="group flex h-8 items-center gap-3"
                >
                  <span
                    className={`hidden font-headline text-[11px] font-bold uppercase tracking-[0.16em] transition md:inline ${
                      on ? "text-neutral-950" : "text-neutral-400"
                    } opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 ${""
                    }`}
                  >
                    {pad(i)} {s.label[lang]}
                  </span>
                  <span
                    className={`block h-px transition-all ${on ? "w-8 bg-neutral-950" : "w-4 bg-neutral-400 group-hover:bg-neutral-700"}`}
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
  const cv = lang === "en" ? "/CV-dewa-dharma-en.pdf" : "/CV-dewa-dharma-id.pdf";
  return (
    <Pinned id="launch" screens={2.2}>
      {(p) => <LaunchScene p={p} t={t} cv={cv} />}
    </Pinned>
  );
}

function LaunchScene({ p, t, cv }: { p: MotionValue<number>; t: (typeof translations)["en"]; cv: string }) {
  const left = useTransform(p, [0.15, 0.7], ["0vw", "-30vw"]);
  const right = useTransform(p, [0.15, 0.7], ["0vw", "30vw"]);
  const title = useTransform(p, [0.3, 0.7], [1, 0]);
  const quiet = useTransform(p, [0, 0.2], [1, 0]);
  const rocketY = useTransform(p, [0.1, 0.95], ["0svh", "-120svh"]);
  const trail = useTransform(p, [0.1, 0.95], [0, 1]);
  return (
    <div className="relative flex h-full flex-col justify-center px-6 md:px-14 lg:px-20">
      <h1 className="font-headline text-[13vw] font-extrabold leading-[0.9] tracking-[-0.06em] md:text-[8.5vw]">
        <motion.span className="block" style={{ x: left, opacity: title }}>
          {t.techPage.titleLine1}
        </motion.span>
        <motion.span className="block text-neutral-400" style={{ x: right, opacity: title }}>
          {t.techPage.titleLine2}
        </motion.span>
      </h1>
      <motion.div style={{ opacity: quiet }} className="mt-8 max-w-xl">
        <p className="text-base leading-relaxed text-neutral-600 md:text-lg">{t.hero.tagline}</p>
        <div className="mt-6 flex flex-wrap gap-3 font-headline text-xs font-bold uppercase tracking-[0.14em]">
          <a href={cv} download className="inline-flex h-11 items-center gap-2 bg-neutral-950 px-5 text-[#f4f1ea]">
            <Download size={14} /> {t.hero.downloadCV}
          </a>
          <Link href="/contact" className="inline-flex h-11 items-center gap-2 border border-neutral-950 px-5">
            {t.techPage.collaborate} <ArrowUpRight size={14} />
          </Link>
        </div>
      </motion.div>

      {/* the rocket from the old hero, leaving the page and drawing its trail */}
      <motion.div
        aria-hidden
        style={{ y: rocketY }}
        className="pointer-events-none absolute bottom-[-6rem] right-[10vw] w-10 md:right-[7vw] md:w-14"
      >
        <svg viewBox="0 0 24 44" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2c4 4 5.5 9 5.5 15v8h-11v-8C6.5 11 8 6 12 2z" />
          <circle cx="12" cy="13" r="2.2" />
          <path d="M6.5 19l-3.5 5v4l3.5-3M17.5 19l3.5 5v4l-3.5-3" />
          <path className="hero-flame" d="M9.5 29c0 3 1 6 2.5 10 1.5-4 2.5-7 2.5-10" />
        </svg>
        <svg viewBox="0 0 2 400" className="mx-auto h-[60svh] w-[2px]" preserveAspectRatio="none">
          <motion.path d="M1 0 V400" stroke="currentColor" strokeWidth={2} strokeDasharray="2 6" style={{ pathLength: trail }} />
        </svg>
      </motion.div>

      <motion.p
        style={{ opacity: quiet }}
        className="absolute bottom-8 left-6 font-headline text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500 md:left-14 lg:left-20"
      >
        {t === translations.en ? "Scroll to launch ↓" : "Gulir untuk meluncur ↓"}
      </motion.p>
    </div>
  );
}

/* ---------------------------------------------------------------- 01 who */

function Who({ label, text }: { label: string; text: string }) {
  const words = text.split(/\s+/);
  return (
    <Pinned id="who" screens={2.5}>
      {(p) => (
        <div className="flex h-full flex-col justify-center px-6 md:px-14 lg:px-20">
          <p className="mb-8 font-headline text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">01 · {label}</p>
          <p className="max-w-5xl font-headline text-[1.7rem] font-bold leading-[1.2] tracking-[-0.03em] md:text-5xl lg:text-[3.4rem]">
            {words.map((w, i) => (
              <Word key={i} p={p} from={0.05 + (0.8 * i) / words.length} to={0.05 + (0.8 * (i + 1)) / words.length}>
                {w}
              </Word>
            ))}
          </p>
        </div>
      )}
    </Pinned>
  );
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
  return (
    <motion.article
      style={still ? undefined : { opacity: i === 0 ? first : opacity, y: i === 0 ? 0 : y }}
      className={`${still ? "" : "absolute inset-0"} grid content-center items-center gap-8 px-6 md:grid-cols-[1fr_minmax(0,28rem)] md:gap-16 md:px-14 lg:px-20`}
    >
      <div>
        <p className="mb-6 font-headline text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
          02 · {lang === "en" ? "Focus" : "Fokus"} — {pad(i + 1)} / {pad(n)}
        </p>
        <h2 className="font-headline text-4xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-7xl">{s.title}</h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg">{s.body}</p>
      </div>
      <div className="mx-auto aspect-square w-[min(62vw,22rem)] md:w-full">
        <Icon p={local} />
      </div>
    </motion.article>
  );
}

/** The first specialty is already up when the scene arrives. */
function useFirst(opacity: MotionValue<number>, p: MotionValue<number>) {
  return useTransform([opacity, p] as MotionValue<number>[], ([o, v]: number[]) => (v < 0.1 ? 1 : o));
}

/* ---------------------------------------------------------------- 03 work */

function Work({ lang }: { lang: Lang }) {
  const desktop = useIsDesktop();
  const reduce = useReducedMotion();
  const items = PROJECTS.map(({ id, Art }) => ({ a: artifacts.find((x) => x.id === id)!, Art }));

  if (!desktop || reduce)
    return (
      <section id="work" data-scene className="px-6 py-24 md:px-14 lg:px-20">
        <WorkHeading lang={lang} />
        <div className="mt-12 grid gap-24">
          {items.map(({ a, Art }, i) => (
            <StackedPanel key={a.id} a={a} Art={Art} i={i} lang={lang} />
          ))}
        </div>
      </section>
    );

  return (
    <Pinned id="work" screens={PROJECTS.length + 1}>
      {(p) => <Track p={p} items={items} lang={lang} />}
    </Pinned>
  );
}

function WorkHeading({ lang }: { lang: Lang }) {
  return (
    <p className="font-headline text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
      03 · {lang === "en" ? "Selected work" : "Karya pilihan"}
    </p>
  );
}

type Item = { a: (typeof artifacts)[number]; Art: ComponentType<{ p: MotionValue<number> }> };

function Track({ p, items, lang }: { p: MotionValue<number>; items: Item[]; lang: Lang }) {
  const span = items.length - 1;
  const x = useTransform(p, [0.05, 0.95], ["0vw", `-${span * 100}vw`]);
  return (
    <div className="relative h-full">
      <div className="absolute left-14 top-24 z-10 lg:left-20">
        <WorkHeading lang={lang} />
      </div>
      <motion.div style={{ x }} className="flex h-full">
        {items.map((it, i) => (
          <TrackPanel key={it.a.id} {...it} i={i} p={p} n={items.length} lang={lang} />
        ))}
      </motion.div>
    </div>
  );
}

function TrackPanel({ a, Art, i, p, n, lang }: Item & { i: number; p: MotionValue<number>; n: number; lang: Lang }) {
  // the panel draws while it slides in and holds the centre
  const at = 0.05 + (0.9 * i) / (n - 1);
  const local = useTransform(p, [at - 0.9 / (n - 1) + 0.05, at + 0.08], [0, 1]);
  const opening = useTransform(p, [0, 0.12], [0.2, 1]);
  return (
    <div className="grid h-full w-screen shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-12 px-14 pt-16 lg:px-20">
      <PanelText a={a} i={i} n={n} lang={lang} />
      <div className="aspect-[4/3] w-full max-w-[40rem]">
        <Art p={i === 0 ? opening : local} />
      </div>
    </div>
  );
}

function StackedPanel({ a, Art, i, lang }: Item & { i: number; lang: Lang }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "center 45%"] });
  const done = useTransform(scrollYProgress, () => 1);
  return (
    <article ref={ref} className="grid gap-8 md:grid-cols-2 md:items-center">
      <div className="aspect-[4/3] w-full">
        <Art p={reduce ? done : scrollYProgress} />
      </div>
      <PanelText a={a} i={i} n={PROJECTS.length} lang={lang} />
    </article>
  );
}

function PanelText({ a, i, n, lang }: { a: (typeof artifacts)[number]; i: number; n: number; lang: Lang }) {
  const [name, ...rest] = a.title[lang].split(/:\s|\s\(/);
  const subtitle = rest.join(" ").replace(/\)$/, "");
  return (
    <div>
      <p className="font-headline text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
        {pad(i + 1)} / {pad(n)} · {a.role[lang]}
      </p>
      <h3 className="mt-4 font-headline text-5xl font-extrabold leading-[0.9] tracking-[-0.06em] md:text-7xl">{name}</h3>
      {subtitle && <p className="mt-2 font-headline text-lg font-bold tracking-[-0.02em] text-neutral-500">{subtitle}</p>}
      <p className="mt-6 line-clamp-5 max-w-xl text-[15px] leading-relaxed text-neutral-600 md:text-base">{a.description[lang]}</p>
      {a.techStack && (
        <ul className="mt-6 flex max-w-xl flex-wrap gap-2">
          {a.techStack.slice(0, 6).map((s) => (
            <li key={s} className="border border-neutral-300 px-2.5 py-1 font-headline text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-600">
              {s}
            </li>
          ))}
        </ul>
      )}
      <Link
        href={`/portfolio#${a.id}`}
        className="mt-6 inline-flex h-11 items-center gap-2 font-headline text-xs font-bold uppercase tracking-[0.14em] underline-offset-4 hover:underline"
      >
        {lang === "en" ? "Read the case" : "Baca kasusnya"} <ArrowRight size={14} />
      </Link>
    </div>
  );
}

/* ---------------------------------------------------------------- coda */

function Coda({ lang }: { lang: Lang }) {
  return (
    <section className="flex min-h-[70svh] flex-col justify-center border-t border-neutral-300 px-6 md:px-14 lg:px-20">
      <p className="font-headline text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
        {lang === "en" ? "Prototype · scenes 04–07 still to come" : "Prototipe · adegan 04–07 menyusul"}
      </p>
      <p className="mt-6 max-w-3xl font-headline text-3xl font-extrabold leading-[1.05] tracking-[-0.04em] md:text-5xl">
        {lang === "en"
          ? "Stack, the rest of the work, and a way to reach me land here next."
          : "Stack, karya lainnya, dan cara menghubungi saya akan mendarat di sini."}
      </p>
      <Link
        href="/tech"
        className="mt-8 inline-flex h-11 w-fit items-center gap-2 border border-neutral-950 px-5 font-headline text-xs font-bold uppercase tracking-[0.14em]"
      >
        {lang === "en" ? "Current tech page" : "Halaman tech sekarang"} <ArrowRight size={14} />
      </Link>
    </section>
  );
}
