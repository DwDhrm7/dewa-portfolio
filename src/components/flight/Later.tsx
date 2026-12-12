"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail, Send } from "lucide-react";
import { artifacts, type Artifact } from "@/data/artifacts";
import { translations } from "@/translations";
import { TransitionLink } from "@/components/RealmTransition";
import Pinned from "./Pinned";
import { ResearchArt, Rocket } from "./Illustrations";
import { eyebrow, pad } from "./Works";
import { useCentered, useTone } from "./style";

type Lang = "id" | "en";
type T = (typeof translations)["en"];

/* ---------------------------------------------------------------- 04 research */

export function Research({ lang, onOpen }: { lang: Lang; onOpen: (a: Artifact) => void }) {
  const studies = ["dangdut-research", "mfcc-research"].map((id) => artifacts.find((a) => a.id === id)!);
  return (
    <Pinned id="research" screens={3} beats={[0.5, 1]}>
      {(p) => (
        <div className="grid h-full content-center gap-4 px-6 pt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-center md:gap-12 md:px-14 md:pr-24 lg:px-20 lg:pr-28">
          <div className="mx-auto aspect-[4/3] w-full max-h-[26svh] max-w-[40rem] md:order-2 md:max-h-none">
            <ResearchArt p={p} />
          </div>
          <div className="md:order-1">
            <p className={eyebrow}>04 · {lang === "en" ? "Research" : "Riset"}</p>
            <h2 className="mt-4 font-headline text-3xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-6xl">
              {lang === "en" ? "Teaching a machine to hear dangdut." : "Mengajari mesin mendengar dangdut."}
            </h2>
            <ol className="mt-4 grid gap-3 md:mt-8 md:gap-6">
              {studies.map((a, i) => (
                <Study key={a.id} a={a} i={i} p={p} lang={lang} onOpen={onOpen} />
              ))}
            </ol>
          </div>
        </div>
      )}
    </Pinned>
  );
}

function Study({ a, i, p, lang, onOpen }: { a: Artifact; i: number; p: MotionValue<number>; lang: Lang; onOpen: (a: Artifact) => void }) {
  // the first study belongs to the waveform and spectrogram, the follow-up to the clusters
  const opacity = useTransform(p, i === 0 ? [0, 0.55, 0.65] : [0.55, 0.65, 1], i === 0 ? [1, 1, 0.35] : [0.35, 1, 1]);
  const reduce = useReducedMotion();
  return (
    <motion.li style={reduce ? undefined : { opacity }} className="border-l border-[var(--fa)] pl-4">
      <p className={eyebrow}>
        {pad(i + 1)} · {a.role[lang]}
      </p>
      <p className="mt-1 line-clamp-2 font-headline text-base font-bold leading-snug tracking-[-0.02em] md:text-xl">{a.title[lang]}</p>
      <button
        onClick={() => onOpen(a)}
        className="mt-1 inline-flex h-9 items-center gap-2 font-headline text-[11px] font-bold uppercase tracking-[0.14em] underline-offset-4 hover:underline"
      >
        {lang === "en" ? "Read the study" : "Baca risetnya"} <ArrowRight size={13} />
      </button>
    </motion.li>
  );
}

/* ---------------------------------------------------------------- 05 journey */

export function Journey({ lang }: { lang: Lang }) {
  const t = translations[lang];
  const r = t.resume;
  // oldest first: the flight path so far
  const stops = [
    { period: r.period, title: r.program, subtitle: r.university, body: r.focus },
    { period: r.exp4Period, title: r.exp4Title, subtitle: r.exp4Subtitle, body: r.exp4Desc },
    { period: r.exp1Period, title: r.exp1Title, subtitle: r.exp1Subtitle, body: r.exp1Desc },
    { period: r.exp3Period, title: r.exp3Title, subtitle: r.exp3Subtitle, body: r.exp3Desc },
    { period: r.exp2Period, title: r.exp2Title, subtitle: r.exp2Subtitle, body: r.exp2Desc },
    { period: r.exp5Period, title: r.exp5Title, subtitle: r.exp5Subtitle, body: r.exp5Desc },
    { period: r.exp6Period, title: r.exp6Title, subtitle: r.exp6Subtitle, body: r.exp6Desc },
  ];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const reduce = useReducedMotion();
  const c = useCentered();
  // the line runs down the middle when centered, beside the dates otherwise
  const line = c ? "left-[5px] md:left-1/2" : "left-[5px] md:left-[calc(9rem+5px)]";
  return (
    <section id="journey" data-scene data-snap {...useTone("journey")} className={`px-6 py-28 md:px-14 md:py-40 lg:px-20 ${c ? "md:text-center" : ""}`}>
      <p className={eyebrow}>05 · {lang === "en" ? "Journey" : "Jejak"}</p>
      <h2 className={`mt-4 max-w-4xl font-headline ${c ? "md:mx-auto" : ""} text-4xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-7xl`}>
        {lang === "en" ? "The flight path so far." : "Perjalanan sejauh ini."}
      </h2>
      <p className={`mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg ${c ? "md:mx-auto" : ""}`}>{r.summary}</p>

      <div ref={ref} className="relative mt-16 md:mt-24">
        <div className={`absolute bottom-0 top-0 w-px bg-neutral-300 ${line}`} />
        <motion.div
          className={`absolute bottom-0 top-0 w-px origin-top bg-[var(--fa)] ${line}`}
          style={{ scaleY: reduce ? 1 : scrollYProgress }}
        />
        <ol className="grid gap-14 md:gap-20">
          {stops.map((s, i) => (c ? <CenteredStop key={s.title + s.period} s={s} left={i % 2 === 0} reduce={!!reduce} /> : (
            <motion.li
              key={s.title + s.period}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.5 }}
              className="relative grid gap-2 pl-8 md:grid-cols-[9rem_1fr] md:gap-0 md:pl-0"
            >
              <span className="absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border border-[var(--fa)] bg-[#f4f1ea] md:left-[9rem]" />
              <p className={`${eyebrow} md:pr-8 md:pt-1 md:text-right`}>{s.period}</p>
              <div className="md:pl-12">
                <h3 className="font-headline text-2xl font-bold leading-tight tracking-[-0.03em] md:text-3xl">{s.title}</h3>
                <p className="mt-1 font-headline text-sm font-bold uppercase tracking-[0.12em] text-neutral-500">{s.subtitle}</p>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-neutral-600 md:text-base">{s.body}</p>
              </div>
            </motion.li>
          )))}
        </ol>
      </div>
    </section>
  );
}

type Stop = { period: string; title: string; subtitle: string; body: string };

/** A stop on the centered timeline: the story on one side of the line, its date on the other, alternating. */
function CenteredStop({ s, left, reduce }: { s: Stop; left: boolean; reduce: boolean }) {
  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.5 }}
      className="relative grid gap-2 pl-8 text-left md:grid-cols-2 md:gap-x-24 md:pl-0"
    >
      <span className="absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border border-[var(--fa)] bg-[#f4f1ea] md:left-1/2 md:-translate-x-[5px]" />
      <p className={`${eyebrow} md:pt-1 ${left ? "md:order-2" : "md:text-right"}`}>{s.period}</p>
      <div className={left ? "md:order-1 md:text-right" : ""}>
        <h3 className="font-headline text-2xl font-bold leading-tight tracking-[-0.03em] md:text-3xl">{s.title}</h3>
        <p className="mt-1 font-headline text-sm font-bold uppercase tracking-[0.12em] text-neutral-500">{s.subtitle}</p>
        <p className={`mt-3 max-w-xl text-[15px] leading-relaxed text-neutral-600 md:text-base ${left ? "md:ml-auto" : ""}`}>{s.body}</p>
      </div>
    </motion.li>
  );
}

/* ---------------------------------------------------------------- 06 toolkit */

export function Toolkit({ lang }: { lang: Lang }) {
  const r = translations[lang].resume;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["-35%", "0%"]);
  const skills = r.technicalSkills;
  const half = Math.ceil(skills.length / 2);
  const c = useCentered();
  return (
    <section ref={ref} id="toolkit" data-scene data-snap {...useTone("toolkit")} className="overflow-hidden bg-[var(--fa)] py-28 text-[#f4f1ea] md:py-40">
      <div className={`px-6 md:px-14 lg:px-20 ${c ? "text-center" : ""}`}>
        <p className={`${eyebrow} text-[#f4f1ea]/60`}>06 · {lang === "en" ? "Toolkit" : "Perkakas"}</p>
        <h2 className="mt-4 font-headline text-4xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-7xl">{r.technicalSkillsTitle}</h2>
      </div>

      <div className="mt-14 grid gap-3 md:mt-20 md:gap-5">
        {[skills.slice(0, half), skills.slice(half)].map((row, k) => (
          <motion.ul key={k} style={{ x: k === 0 ? left : right }} className="flex w-max gap-3 md:gap-5">
            {[...row, ...row].map((s, i) => (
              <li key={s.name + i}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={i >= row.length ? -1 : undefined}
                  aria-hidden={i >= row.length || undefined}
                  className="block whitespace-nowrap border border-white/20 px-5 py-3 font-headline text-2xl font-extrabold tracking-[-0.04em] transition hover:bg-[#f4f1ea] hover:text-[var(--fa)] md:px-7 md:py-4 md:text-5xl"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </motion.ul>
        ))}
      </div>

      <div className="mt-20 grid gap-12 px-6 md:mt-28 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16 md:px-14 lg:px-20">
        <div>
          <h3 className="font-headline text-2xl font-bold tracking-[-0.03em] md:text-3xl">{r.workflowTitle}</h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#f4f1ea]/65">{r.workflowDescription}</p>
        </div>
        <div>
          <h3 className={`${eyebrow} text-[#f4f1ea]/60`}>{r.aiStackTitle}</h3>
          <ul className="mt-4 divide-y divide-white/10">
            {r.aiStack.map((a) => (
              <li key={a.name} className="grid gap-1 py-4 md:grid-cols-[9rem_1fr] md:gap-6">
                <span className="font-headline text-lg font-bold tracking-[-0.02em]">{a.name}</span>
                <span className="text-[15px] leading-relaxed text-[#f4f1ea]/65">{a.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 07 landing */

export function Landing({ lang, gatewayLabel }: { lang: Lang; gatewayLabel: string }) {
  const t = translations[lang];
  return (
    <section id="contact" data-scene {...useTone("contact")}>
      <Pinned id="touchdown" screens={1.8} beats={[1]}>
        {(p) => <Touchdown p={p} t={t} lang={lang} />}
      </Pinned>
      <Contact t={t} lang={lang} gatewayLabel={gatewayLabel} />
    </section>
  );
}

function Touchdown({ p, t, lang }: { p: MotionValue<number>; t: T; lang: Lang }) {
  const y = useTransform(p, [0, 0.6], ["-70svh", "0svh"]);
  const flame = useTransform(p, [0.5, 0.62], [1, 0]);
  const dust = useTransform(p, [0.58, 0.66, 0.8], [0, 1, 0]);
  const title = useTransform(p, [0.55, 0.75], [0, 1]);
  const rise = useTransform(p, [0.55, 0.75], [30, 0]);
  return (
    <div className="relative flex h-full flex-col items-center justify-end px-6 pb-[18svh] text-center md:px-14">
      <motion.div style={{ opacity: title, y: rise }} className="mb-16 md:mb-20">
        <p className={eyebrow}>07 · {lang === "en" ? "Landing" : "Pendaratan"}</p>
        <h2 className="mt-4 font-headline text-[13vw] font-extrabold leading-[0.9] tracking-[-0.06em] md:text-[7.5vw]">{t.contact.title}</h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg">{t.contact.readyDesc}</p>
      </motion.div>
      <div className="relative w-12 md:w-14">
        <motion.div style={{ y }}>
          <div className="relative">
            <Rocket flame={false} />
            <motion.div style={{ opacity: flame }} className="absolute inset-0">
              <Rocket />
            </motion.div>
          </div>
        </motion.div>
        <motion.div style={{ opacity: dust }} className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 gap-10" aria-hidden>
          <span className="h-px w-6 bg-[var(--fa)]" />
          <span className="h-px w-6 bg-[var(--fa)]" />
        </motion.div>
      </div>
      <div className="h-px w-full max-w-md bg-[var(--fa)]" />
    </div>
  );
}

function Contact({ t, lang, gatewayLabel }: { t: T; lang: Lang; gatewayLabel: string }) {
  const c = t.contact;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const links = [
    { Icon: Mail, label: c.emailInfo, value: "madedharmaputrasantikaidewa@gmail.com", href: "mailto:madedharmaputrasantikaidewa@gmail.com" },
    { Icon: Linkedin, label: c.linkedinInfo, value: "idewamadedharmaputrasantika", href: "https://www.linkedin.com/in/idewamadedharmaputrasantika/" },
    { Icon: Github, label: c.githubInfo, value: "DwDhrm7", href: "https://github.com/DwDhrm7" },
  ];

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    try {
      const res = await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
        { from_name: form.name, from_email: form.email, message: form.message, to_name: "Dewa Dharma" },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ""
      );
      if (res.status !== 200) throw new Error();
      setState("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setState("error");
    }
  };

  const field = "w-full border-b border-neutral-400 bg-transparent py-3 text-base text-neutral-950 outline-none transition placeholder:text-neutral-400 focus:border-[var(--fa)]";
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const busy = state === "sending";

  return (
    <div data-snap className="px-6 pb-16 pt-24 md:px-14 md:pt-8 md:pb-24 lg:px-20">
      <div className="grid gap-16 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-20">
        <form onSubmit={submit} className="grid gap-6">
          <h3 className={eyebrow}>{c.formTitle}</h3>
          <label className="grid gap-1">
            <span className="sr-only">{c.nameLabel}</span>
            <input required disabled={busy} value={form.name} onChange={set("name")} placeholder={c.namePlaceholder} className={field} />
          </label>
          <label className="grid gap-1">
            <span className="sr-only">{c.emailLabel}</span>
            <input required disabled={busy} type="email" value={form.email} onChange={set("email")} placeholder={c.emailPlaceholder} className={field} />
          </label>
          <label className="grid gap-1">
            <span className="sr-only">{c.messageLabel}</span>
            <textarea required disabled={busy} rows={5} value={form.message} onChange={set("message")} placeholder={c.messagePlaceholder} className={`${field} resize-none`} />
          </label>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-12 w-fit items-center gap-2 bg-[var(--fa)] px-6 font-headline text-xs font-bold uppercase tracking-[0.14em] text-[#f4f1ea] disabled:opacity-60"
          >
            <Send size={14} /> {busy ? c.sending : c.sendButton}
          </button>
          <p aria-live="polite" className={`text-sm ${state === "error" ? "text-red-700" : "text-neutral-600"}`}>
            {state === "sent" ? c.successInline : state === "error" ? c.errorInline : ""}
          </p>
        </form>

        <div>
          <h3 className={eyebrow}>{c.directLines}</h3>
          <ul className="mt-4 divide-y divide-neutral-300 border-y border-neutral-300">
            {links.map(({ Icon, label, value, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 py-5"
                >
                  <Icon size={18} className="shrink-0" />
                  <span className="min-w-0 flex-1">
                    <span className={`${eyebrow} block`}>{label}</span>
                    <span className="mt-1 block break-all font-headline text-base font-bold tracking-[-0.02em] md:text-lg">{value}</span>
                  </span>
                  <ArrowUpRight size={16} className="shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={lang === "en" ? "/CV-dewa-dharma-en.pdf" : "/CV-dewa-dharma-id.pdf"}
              download
              className="inline-flex h-11 items-center gap-2 border border-[var(--fa)] px-5 font-headline text-xs font-bold uppercase tracking-[0.14em] text-[var(--fa)]"
            >
              <Download size={14} /> {t.hero.downloadCV}
            </a>
          </div>
        </div>
      </div>

      <div className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-300 pt-6 font-headline text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500">
        <span>© {new Date().getFullYear()} Dewa Dharma</span>
        <TransitionLink href="/" to="gateway" title="Dewa Dharma" label={gatewayLabel} className="inline-flex h-11 items-center gap-2 hover:text-neutral-950">
          <ArrowLeft size={14} /> {lang === "en" ? "Back" : "Kembali"}
        </TransitionLink>
      </div>
    </div>
  );
}
