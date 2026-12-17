"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";
import { SameProfile } from "./SameProfile";
import {
  ActivityIcon,
  NotesIcon,
  NudgeIcon,
  ChartIcon,
  TargetIcon,
} from "./Icons";

const ease = [0.22, 1, 0.36, 1] as const;

type Sector = "Fintech" | "Healthtech";

type Metric = {
  label: string;
  /** number = can tick, string = static */
  value: number | string;
  suffix?: string;
  /** true = this number slowly climbs (never falls) while the dashboard is on screen */
  rising?: boolean;
};

const SECTORS: Record<Sector, { tag: string; metrics: Metric[] }> = {
  Fintech: {
    tag: "Lending · Investing",
    metrics: [
      { label: "Adoption likelihood", value: 81, suffix: "%", rising: true },
      { label: "KYC drop-off", value: 63, suffix: "%" },
      { label: "Engagement (EIS)", value: 73, rising: true },
    ],
  },
  Healthtech: {
    tag: "Telemedicine · Adherence",
    metrics: [
      { label: "Adherence index", value: 68, suffix: "%", rising: true },
      { label: "30-day churn", value: 45, suffix: "%" },
      { label: "Trust signal", value: "B+" },
    ],
  },
};

const SIDEBAR: { label: string; icon: ReactNode }[] = [
  { label: "Signals", icon: <ActivityIcon className="size-[18px]" /> },
  { label: "Cohorts", icon: <NotesIcon className="size-[18px]" /> },
  { label: "Profiles", icon: <TargetIcon className="size-[18px]" /> },
  { label: "Nudges", icon: <NudgeIcon className="size-[18px]" /> },
  { label: "Reports", icon: <ChartIcon className="size-[18px]" /> },
];

// 0 = lightest … 3 = strongest
const HEAT = [
  { row: "Scarcity", cells: [2, 3, 1, 3, 0] },
  { row: "Social proof", cells: [3, 3, 2, 1, 2] },
  { row: "Defaults", cells: [1, 2, 3, 3, 1] },
  { row: "Framing", cells: [0, 1, 2, 3, 3] },
];
const HEAT_COLOR = [
  "var(--heat-0)",
  "var(--heat-1)",
  "var(--heat-2)",
  "var(--heat-3)",
];

/** Heading block above the sector view. Fintech tells the "same profile" story; Healthtech keeps the dashboard. */
const COPY: Record<Sector, { eyebrow: string; title: string; body: string }> = {
  Fintech: {
    eyebrow: "Why the data misses it",
    title: "Same profile, different behaviour.",
    body: "Most journeys are designed around who the customer is on paper. But two people with the same income, age and credit history can behave very differently once they\u2019re inside the journey. PSYFI measures what sits underneath the profile: how each group of users actually decides, from what they do in the journey. That shows why different groups stall.",
  },
  Healthtech: {
    eyebrow: "PsyFi OS",
    title: "One view: scores, profiles, nudge-sensitivity.",
    body: "The Behavioural Intelligence Dashboard: engagement scores, behavioural user profiles, adoption-likelihood, sector-fit, and nudge-sensitivity heatmaps.",
  },
};

const MAX_RISE = 3; // rising numbers climb at most +3, then hold
const NO_DRIFT: Record<Sector, number[]> = {
  Fintech: [0, 0, 0],
  Healthtech: [0, 0, 0],
};

export function Product() {
  const [sector, setSector] = useState<Sector>("Fintech");
  const data = SECTORS[sector];

  // The Fintech view is very tall (the pinned scroll area), the Healthtech view is short.
  // If you switch while scrolled down inside the Fintech part, the page gets shorter under
  // you and you would land in the next section. So after a switch, if the top of this
  // section is above the screen, bring it back into view.
  const sectionRef = useRef<HTMLElement>(null);
  const firstSwitch = useRef(true);
  useEffect(() => {
    if (firstSwitch.current) {
      firstSwitch.current = false;
      return;
    }
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    if (window.scrollY > top) window.scrollTo({ top, behavior: "auto" });
  }, [sector]);

  // Live "data" feel -------------------------------------------------------
  const reduce = useReducedMotion();
  const dashRef = useRef<HTMLDivElement>(null);
  const inView = useInView(dashRef, { margin: "-80px" });
  const live = inView && !reduce;

  const [drift, setDrift] = useState<Record<Sector, number[]>>(NO_DRIFT);
  const [pulse, setPulse] = useState<{
    id: number;
    r: number;
    c: number;
  } | null>(null);

  // "rising" numbers climb by 1 every ~2.6s (never fall), then reset off-screen
  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => {
      setDrift((prev) => {
        const movable = SECTORS[sector].metrics
          .map((m, i) => (m.rising && prev[sector][i] < MAX_RISE ? i : -1))
          .filter((i) => i >= 0);
        if (movable.length === 0) return prev;
        const idx = movable[Math.floor(Math.random() * movable.length)];
        const next = [...prev[sector]];
        next[idx] += 1;
        return { ...prev, [sector]: next };
      });
    }, 2600);
    return () => {
      clearInterval(id);
      setDrift(NO_DRIFT); // reset quietly when the dashboard leaves the screen
    };
  }, [live, sector]);

  // a random heatmap cell pulses every ~1.8s
  useEffect(() => {
    if (!live) return;
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      setPulse({
        id: n,
        r: Math.floor(Math.random() * HEAT.length),
        c: Math.floor(Math.random() * HEAT[0].cells.length),
      });
    }, 1800);
    return () => clearInterval(id);
  }, [live]);

  const head = (
    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
      <motion.div
        key={sector}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease }}
      >
        <Eyebrow>{COPY[sector].eyebrow}</Eyebrow>
        <h2 className="mt-5 max-w-[640px] text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.07] tracking-[-0.025em] text-ink [font-family:var(--font-heading)]">
          {COPY[sector].title}
        </h2>
        <p className="mt-5 max-w-[660px] text-[18px] leading-[1.7] text-muted">
          {COPY[sector].body}
        </p>
      </motion.div>

      {/* Sector toggle */}
      <Reveal delay={0.2}>
        <div
          id="markets"
          role="tablist"
          aria-label="Sector"
          className="flex scroll-mt-24 self-start rounded-xl bg-panel p-1 md:self-auto"
        >
          {(Object.keys(SECTORS) as Sector[]).map((name) => {
            const active = name === sector;
            return (
              <button
                key={name}
                role="tab"
                aria-selected={active}
                onClick={() => setSector(name)}
                className={`relative rounded-lg px-[18px] py-2 text-[15px] transition-colors ${active
                  ? "font-semibold text-plum"
                  : "font-medium text-muted hover:text-plum"
                  }`}
              >
                {active && (
                  <motion.span
                    layoutId="sector-pill"
                    className="absolute inset-0 rounded-lg bg-card shadow-[0_1px_3px_rgba(50,18,74,0.12)]"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                  />
                )}
                <span className="relative">{name}</span>
              </button>
            );
          })}
        </div>
      </Reveal>
    </div>
  );

  return (
    <section id="product" ref={sectionRef} className="bg-warm py-16 md:py-24">
      <Container>
        {sector === "Fintech" ? (
          <SameProfile header={head} />
        ) : (
          <>
            {head}
            <div ref={dashRef} className="mt-14">
              <Reveal y={36} scale={0.98}>
                <div className="rounded-[28px] border border-line bg-frame px-2.5 pb-2.5">
                  <div className="flex h-[45px] items-center gap-2 px-2.5">
                    <span className="size-[11px] rounded-full bg-dot" />
                    <span className="size-[11px] rounded-full bg-dot" />
                    <span className="size-[11px] rounded-full bg-dot" />
                  </div>

                  <div className="flex min-h-[354px] overflow-hidden rounded-[22px] border border-line bg-card">
                    {/* Sidebar */}
                    <aside className="hidden w-[188px] shrink-0 bg-[#1a0a25] px-[17px] pt-5 md:block">
                      <Logo className="h-[22px] w-auto" onDark />
                      <ul className="mt-7 flex flex-col gap-[7px]">
                        {SIDEBAR.map(({ label, icon }, i) => (
                          <motion.li
                            key={label}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 0.4,
                              ease,
                              delay: 0.35 + i * 0.07,
                            }}
                            className={`flex h-9 items-center gap-3 rounded-[10px] px-3 text-[15px] transition-colors ${i === 0
                              ? "bg-[#2c1840] text-white"
                              : "text-white/90 hover:bg-[#241231]"
                              }`}
                          >
                            {icon}
                            {label}
                          </motion.li>
                        ))}
                      </ul>
                    </aside>

                    {/* Panel */}
                    <div className="min-w-0 flex-1 p-6 pt-[29px] md:px-[25px]">
                      <div className="flex items-center justify-between gap-3">
                        <motion.div
                          key={data.tag}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, ease }}
                        >
                          <Eyebrow>{data.tag}</Eyebrow>
                        </motion.div>

                        <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-faint">
                          <span className="relative flex size-2">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-coral opacity-70 motion-reduce:animate-none" />
                            <span className="relative inline-flex size-2 rounded-full bg-coral" />
                          </span>
                          Live · sample data
                        </span>
                      </div>

                      <div className="mt-4 grid gap-[15px] sm:grid-cols-3">
                        {data.metrics.map(({ label, value, suffix }, i) => {
                          const shown =
                            typeof value === "number"
                              ? `${value + drift[sector][i]}${suffix ?? ""}`
                              : value;
                          return (
                            <motion.div
                              key={`${sector}-${label}`}
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.45,
                                ease,
                                delay: i * 0.07,
                              }}
                              className="min-h-[94px] rounded-[14px] border border-line p-4"
                            >
                              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">
                                {label}
                              </p>
                              <p
                                className={`mt-1.5 text-[34px] font-bold leading-none tracking-[-0.02em] [font-family:var(--font-heading)] ${i === 0 ? "text-coral" : "text-ink"
                                  }`}
                              >
                                <motion.span
                                  key={shown}
                                  className="inline-block tabular-nums"
                                  initial={{ opacity: 0, y: -8 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.3, ease }}
                                >
                                  {shown}
                                </motion.span>
                              </p>
                            </motion.div>
                          );
                        })}
                      </div>

                      <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.08em] text-faint">
                        Nudge-sensitivity heatmap
                      </p>
                      <ul className="mt-3 flex flex-col gap-[5px]">
                        {HEAT.map(({ row, cells }, ri) => (
                          <li key={row} className="flex items-center">
                            <span className="w-[92px] text-[12.5px] text-fact">
                              {row}
                            </span>
                            <span className="flex gap-1">
                              {cells.map((level, ci) => (
                                <span
                                  key={ci}
                                  className="relative block h-[14px] w-7"
                                >
                                  <motion.span
                                    initial={{ opacity: 0, scale: 0.4 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                      duration: 0.4,
                                      ease,
                                      delay: 0.6 + ri * 0.08 + ci * 0.05,
                                    }}
                                    className="block size-full rounded-[4px]"
                                    style={{ background: HEAT_COLOR[level] }}
                                  />
                                  {pulse &&
                                    pulse.r === ri &&
                                    pulse.c === ci && (
                                      <motion.span
                                        key={pulse.id}
                                        aria-hidden
                                        initial={{ opacity: 0.85, scale: 1 }}
                                        animate={{ opacity: 0, scale: 1.7 }}
                                        transition={{
                                          duration: 0.9,
                                          ease: "easeOut",
                                        }}
                                        className="pointer-events-none absolute inset-0 rounded-[4px] bg-coral"
                                      />
                                    )}
                                </span>
                              ))}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </>
        )}
      </Container>
    </section>
  );
}