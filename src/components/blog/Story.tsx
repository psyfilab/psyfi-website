"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useReducedMotion,
} from "motion/react";
import { Logo } from "../Logo";
import type { Chart, Post, Slide } from "@/lib/posts";

const ease = [0.22, 1, 0.36, 1] as const;

/** Slides are designed on a 1080 x 1350 canvas. u(px) scales a size to the card's width. */
const u = (px: number) => `${(px / 10.8).toFixed(3)}cqw`;

const HAND = "[font-family:var(--font-hand),cursive]";
const HEAD = "[font-family:var(--font-heading)]";
const DISPLAY = "[font-family:var(--font-display),var(--font-heading)]";
const bigFont = (post: Post) => (post.heavy ? DISPLAY : HEAD);

const DarkCtx = createContext(true);
const useDark = () => useContext(DarkCtx);

/** Colours that change between the dark plum and the cream slides. */
const C = (dark: boolean) => ({
  fg: dark ? "text-[#f6f0e8]" : "text-[#3a1f55]",
  body: dark ? "text-[#efe6f7]" : "text-[#4a3a5c]",
  sub: dark ? "text-[#d8cbe8]" : "text-[#6b5c80]",
  track: dark ? "bg-white/10" : "bg-[#3a1f55]/10",
  ringTrack: dark ? "rgba(255,255,255,0.12)" : "rgba(58,31,85,0.12)",
  seg: dark
    ? "border-white/25 bg-white/5"
    : "border-[#3a1f55]/25 bg-[#3a1f55]/5",
  segOff: dark
    ? "text-[#e6dcf0] hover:bg-white/10"
    : "text-[#4a3a5c] hover:bg-[#3a1f55]/10",
  hand: dark ? "#cdbdea" : "#7d6a96",
});

const CORAL = "#ee7867";
const LAV = "#d3c3e8";
const SALMON = "#f4907a";

/* ---------- small building blocks ---------- */

/** A highlight with ragged, torn-paper top and bottom edges. */
const ZIG = (() => {
  const steps = 24;
  const top: string[] = [];
  const bottom: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = ((i / steps) * 100).toFixed(2);
    top.push(`${x}% ${i % 2 ? "0.07em" : "0em"}`);
    bottom.unshift(`${x}% calc(100% - ${i % 2 ? "0em" : "0.07em"})`);
  }
  return `polygon(${[...top, ...bottom].join(",")})`;
})();

function Torn({
  bg,
  color,
  children,
  className = "",
}: {
  bg: string;
  color: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-block px-[0.16em] ${className}`}
      style={{ background: bg, color, clipPath: ZIG }}
    >
      {children}
    </span>
  );
}

/** Turns the small text markup into styled pieces (see posts.ts). */
function rich(text: string, dark = true): ReactNode[] {
  const re =
    /(\[\[.+?\]\]|\{\{.+?\}\}|\(\(.+?\)\)|~~.+?~~|\*\*.+?\*\*|\*.+?\*)/g;
  return text.split(re).map((part, i) => {
    if (part.startsWith("[[")) {
      return (
        <Torn key={i} bg={CORAL} color={dark ? "#fff" : "#2d1642"}>
          {part.slice(2, -2)}
        </Torn>
      );
    }
    if (part.startsWith("{{")) {
      return (
        <Torn key={i} bg={LAV} color="#2d1642">
          {part.slice(2, -2)}
        </Torn>
      );
    }
    if (part.startsWith("((")) {
      return (
        <Torn key={i} bg={SALMON} color="#2d1642">
          {part.slice(2, -2)}
        </Torn>
      );
    }
    if (part.startsWith("~~"))
      return (
        <span key={i} className="text-coral">
          {part.slice(2, -2)}
        </span>
      );
    if (part.startsWith("**"))
      return (
        <b key={i} className="font-bold">
          {part.slice(2, -2)}
        </b>
      );
    if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

/** Fades and rises in once its slide has been reached. */
function Rise({
  show,
  delay = 0,
  y = 26,
  className,
  style,
  children,
}: {
  show: boolean;
  delay?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={false}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.7, ease, delay: show ? delay : 0 }}
    >
      {children}
    </motion.div>
  );
}

/** Counts up to `to` once `run` is true. */
function Count({ to, run }: { to: number; run: boolean }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (reduce) {
      setN(to);
      return;
    }
    const c = animate(0, to, {
      duration: 1.5,
      ease,
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => c.stop();
  }, [run, to, reduce]);
  return <span className="tabular-nums">{n.toLocaleString("en-US")}</span>;
}

/** Pill buttons used for the tap-to-try interactions. */
function Segmented({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: number;
  onChange: (i: number) => void;
}) {
  const c = C(useDark());
  return (
    <div
      role="tablist"
      className={`inline-flex rounded-full border ${c.seg}`}
      style={{ padding: u(6), gap: u(6) }}
    >
      {options.map((o, i) => (
        <button
          key={o}
          type="button"
          role="tab"
          aria-selected={i === value}
          onClick={() => onChange(i)}
          className={`rounded-full font-semibold transition-colors duration-200 ${
            i === value ? "bg-coral text-[#2d1642]" : c.segOff
          }`}
          style={{ fontSize: u(30), padding: `${u(12)} ${u(30)}` }}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

/* ---------- the frame every slide sits in ---------- */

function Frame({
  dark,
  badge,
  badgeTone,
  index,
  total,
  children,
  foot,
}: {
  dark: boolean;
  badge: string;
  badgeTone: "coral" | "lav";
  index: number;
  total: number;
  children: ReactNode;
  foot?: ReactNode;
}) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden ${
        dark ? "bg-[#371a44] text-[#f6f0e8]" : "bg-[#f3ede8] text-[#2d1642]"
      }`}
    >
      <div
        className="absolute"
        style={{ left: u(96), top: u(62), width: u(150) }}
      >
        <Logo
          fixed
          className={`h-auto w-full ${dark ? "[filter:url(#psyfi-on-dark)]" : ""}`}
        />
      </div>
      <span
        className="absolute inline-flex items-center justify-center rounded-full border-solid font-bold uppercase"
        style={{
          right: u(92),
          top: u(78),
          height: u(46),
          padding: `0 ${u(38)}`,
          fontSize: u(25),
          letterSpacing: "0.22em",
          borderWidth: u(3),
          color: badgeTone === "coral" ? CORAL : dark ? "#e3d6f2" : "#8a7aa0",
          borderColor:
            badgeTone === "coral" ? CORAL : dark ? "#e3d6f2" : "#8a7aa0",
        }}
      >
        {badge}
      </span>

      <div
        className="absolute flex flex-col"
        style={{ left: u(96), right: u(96), top: u(190), bottom: u(130) }}
      >
        <DarkCtx.Provider value={dark}>{children}</DarkCtx.Provider>
      </div>

      {foot}
      <span
        className="absolute font-bold tabular-nums"
        style={{
          right: u(104),
          bottom: u(58),
          fontSize: u(24),
          letterSpacing: "0.2em",
          color: dark ? "#a592b8" : "#a592b8",
        }}
      >
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
    </div>
  );
}

/* ---------- the slide types ---------- */

type SlideProps<T extends Slide> = {
  s: T;
  shown: boolean;
  index: number;
  total: number;
  post: Post;
};

function CoverSlide({
  s,
  shown,
  index,
  total,
  post,
}: SlideProps<Extract<Slide, { kind: "cover" }>>) {
  const dark = s.dark ?? true;
  const top = s.yearsAt === "top";
  const above = s.yearsAt === "above";
  return (
    <Frame
      dark={dark}
      badge={post.kind}
      badgeTone="coral"
      index={index}
      total={total}
      foot={
        <motion.span
          className="absolute font-bold uppercase text-coral"
          style={{
            left: u(96),
            bottom: u(58),
            fontSize: u(26),
            letterSpacing: "0.3em",
          }}
          animate={shown ? { x: [0, 10, 0] } : { x: 0 }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.4,
          }}
        >
          Swipe →
        </motion.span>
      }
    >
      <div className="flex flex-1 flex-col justify-center">
        <Rise show={shown}>
          <p
            className="font-bold uppercase text-coral"
            style={{ fontSize: u(28), letterSpacing: "0.2em" }}
          >
            No. {s.number}
          </p>
        </Rise>
        <div className="relative">
          <Rise show={shown} delay={0.1}>
            <h3
              className={`${post.heavy ? "" : "font-medium"} ${dark ? "text-[#ebe3f4]" : "text-[#4a3158]"} ${bigFont(post)}`}
              style={{
                fontSize: u(post.heavy ? 190 : 158),
                lineHeight: post.heavy ? 0.98 : 0.93,
                letterSpacing: post.heavy ? "-0.03em" : "-0.045em",
              }}
            >
              {s.title.map((t) => (
                <span key={t} className="block">
                  {t}
                </span>
              ))}
            </h3>
          </Rise>
          <Rise
            show={shown}
            delay={0.5}
            className={`absolute text-coral ${HAND}`}
            style={{
              ...(above
                ? {
                    right: u(-30),
                    top: u(-100),
                    fontSize: u(66),
                    rotate: "-3deg",
                  }
                : top
                  ? {
                      right: u(-6),
                      top: u(70),
                      fontSize: u(66),
                      rotate: "-3deg",
                    }
                  : {
                      right: u(-36),
                      bottom: u(12),
                      fontSize: u(78),
                      rotate: "-6deg",
                    }),
              lineHeight: 1,
              whiteSpace: "nowrap",
            }}
          >
            {s.years}
          </Rise>
        </div>
        <Rise show={shown} delay={0.7} style={{ marginTop: u(76) }}>
          <Torn
            bg={SALMON}
            color="#2d1642"
            className={`!px-[0.5em] !py-[0.4em] leading-[1.25] ${HAND}`}
          >
            <span
              style={{ fontSize: u(54), display: "block", maxWidth: u(800) }}
            >
              {s.hook}
            </span>
          </Torn>
        </Rise>
      </div>
    </Frame>
  );
}

function TimelineSlide({
  s,
  shown,
  index,
  total,
  post,
}: SlideProps<Extract<Slide, { kind: "timeline" }>>) {
  const dark = s.dark ?? false;
  return (
    <Frame
      dark={dark}
      badge={post.kind}
      badgeTone="coral"
      index={index}
      total={total}
    >
      <Rise show={shown}>
        <p
          className="font-bold uppercase text-coral"
          style={{ fontSize: u(26), letterSpacing: "0.22em", marginTop: u(10) }}
        >
          {s.label}
        </p>
      </Rise>
      <div className="flex flex-col" style={{ marginTop: u(46), gap: u(46) }}>
        {s.rows.map((r, i) => (
          <Rise
            key={r.big}
            show={shown}
            delay={0.25 + i * 0.35}
            className="grid items-center"
            style={{ gridTemplateColumns: `${u(332)} 1fr`, columnGap: u(34) }}
          >
            <span
              className={`${bigFont(post)} ${r.tone === "coral" ? "text-coral" : ""}`}
              style={{
                fontSize: u(s.bigSize ?? 140),
                lineHeight: 1,
                letterSpacing: "-0.04em",
              }}
            >
              {r.tone === "torn" ? (
                <Torn bg={LAV} color="#2d1642" className="!px-[0.08em]">
                  {r.big}
                </Torn>
              ) : (
                r.big
              )}
            </span>
            <span style={{ fontSize: u(40), lineHeight: 1.28 }}>
              {r.text.split(/(\{[\d,]+\})/).map((part, k) => {
                const m = part.match(/^\{([\d,]+)\}$/);
                return m ? (
                  <Count
                    key={k}
                    to={Number(m[1].replace(/,/g, ""))}
                    run={shown}
                  />
                ) : (
                  part
                );
              })}
            </span>
          </Rise>
        ))}
      </div>
      <Rise
        show={shown}
        delay={1.4}
        className={`text-coral ${HAND}`}
        style={{
          marginLeft: u(30),
          marginTop: u(22),
          fontSize: u(66),
          lineHeight: 1.12,
          rotate: "-4deg",
        }}
      >
        {s.note}
      </Rise>
      <Rise show={shown} delay={1.6} style={{ marginTop: u(40) }}>
        <p style={{ fontSize: u(40), lineHeight: 1.45 }}>
          <b className="font-serif font-bold">{s.lead}</b> {s.text}
        </p>
      </Rise>
    </Frame>
  );
}

function RevealSlide({
  s,
  shown,
  index,
  total,
  post,
}: SlideProps<Extract<Slide, { kind: "reveal" }>>) {
  const [open, setOpen] = useState(false);
  const dark = s.dark ?? true;
  const c = C(dark);
  return (
    <Frame
      dark={dark}
      badge={post.kind}
      badgeTone="coral"
      index={index}
      total={total}
    >
      <div
        className="flex flex-1 flex-col items-center justify-center text-center"
        style={{ gap: u(54) }}
      >
        <Rise show={shown}>
          <p
            className={`${HAND}`}
            style={{ fontSize: u(54), color: c.hand, rotate: "-4deg" }}
          >
            {s.before.note}
          </p>
          <p
            className={`${c.fg} ${bigFont(post)}`}
            style={{
              fontSize: u(post.heavy ? 88 : 98),
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              marginTop: u(14),
            }}
          >
            {rich(s.before.text)}
          </p>
        </Rise>

        <div className="relative w-full" style={{ minHeight: u(520) }}>
          <AnimatePresence mode="wait" initial={false}>
            {!open ? (
              <motion.div
                key="prompt"
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: shown ? 1 : 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: shown ? 0.8 : 0 }}
              >
                <motion.button
                  type="button"
                  onClick={() => setOpen(true)}
                  aria-expanded={false}
                  className="rounded-full border-2 border-coral font-semibold text-coral"
                  style={{ fontSize: u(34), padding: `${u(26)} ${u(46)}` }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileTap={{ scale: 0.96 }}
                >
                  {s.prompt}
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="answer"
                className="absolute inset-0 flex flex-col items-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease }}
              >
                <p
                  className={`self-end text-coral ${HAND}`}
                  style={{
                    fontSize: u(50),
                    rotate: "-4deg",
                    marginRight: u(10),
                  }}
                >
                  {s.after.note}
                </p>
                <p
                  className={`${c.fg} ${bigFont(post)}`}
                  style={{
                    fontSize: u(post.heavy ? 84 : 92),
                    lineHeight: 1.08,
                    letterSpacing: "-0.04em",
                    marginTop: u(10),
                  }}
                >
                  {rich(s.after.text)}
                </p>
                <p
                  className={`text-coral ${HAND}`}
                  style={{ fontSize: u(48), rotate: "-3deg", marginTop: u(26) }}
                >
                  {s.after.aside}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Frame>
  );
}

function StackSlide({
  s,
  shown,
  index,
  total,
  post,
}: SlideProps<Extract<Slide, { kind: "stack" }>>) {
  const dark = s.dark ?? true;
  const c = C(dark);
  return (
    <Frame
      dark={dark}
      badge={post.kind}
      badgeTone="coral"
      index={index}
      total={total}
    >
      <Rise show={shown}>
        <p
          className="font-bold uppercase text-coral"
          style={{ fontSize: u(26), letterSpacing: "0.22em", marginTop: u(10) }}
        >
          {s.label}
        </p>
      </Rise>
      <div className="flex flex-col items-start" style={{ marginTop: u(40) }}>
        {s.lines.map((line, i) => (
          <Rise key={line} show={shown} delay={0.3 + i * 0.4} y={34}>
            <p
              className={`${c.fg} ${bigFont(post)}`}
              style={{
                fontSize: u(post.heavy ? 100 : 112),
                lineHeight: 1.06,
                letterSpacing: post.heavy ? "-0.03em" : "-0.045em",
              }}
            >
              {rich(line)}
            </p>
          </Rise>
        ))}
      </div>
      <Rise
        show={shown}
        delay={2}
        className={`self-end text-coral ${HAND}`}
        style={{
          fontSize: u(62),
          rotate: "-4deg",
          marginRight: u(120),
          marginTop: u(30),
        }}
      >
        {s.note}
      </Rise>
      <Rise show={shown} delay={2.2} style={{ marginTop: u(46) }}>
        <p className={c.body} style={{ fontSize: u(38), lineHeight: 1.45 }}>
          <b
            className={`${post.heavy ? "font-sans" : "font-serif"} font-bold ${dark ? "text-white" : "text-[#2d1642]"}`}
          >
            {s.lead}
          </b>{" "}
          {s.text}
        </p>
      </Rise>
    </Frame>
  );
}

/* charts inside the question slides */

function JarsChart({
  chart,
  shown,
}: {
  chart: Extract<Chart, { type: "jars" }>;
  shown: boolean;
}) {
  const [sel, setSel] = useState(0);
  const c = C(useDark());
  const o = chart.options[sel];
  return (
    <div style={{ marginTop: u(8) }}>
      <Segmented
        options={chart.options.map((x) => x.label)}
        value={sel}
        onChange={setSel}
      />
      <div
        className="flex items-center"
        style={{ marginTop: u(26), gap: u(40) }}
      >
        <div style={{ width: u(300), flexShrink: 0 }}>
          <p
            className={`font-bold text-coral ${HEAD}`}
            style={{
              fontSize: u(124),
              lineHeight: 1,
              letterSpacing: "-0.05em",
            }}
          >
            <Count key={sel} to={o.value} run={shown} />%
          </p>
          <p className={c.sub} style={{ fontSize: u(28), marginTop: u(8) }}>
            {chart.caption}
          </p>
        </div>
        <div
          className="flex flex-wrap"
          style={{ gap: u(10), flex: 1 }}
          aria-hidden
        >
          {Array.from({ length: o.count }, (_, i) => (
            <motion.span
              key={`${sel}-${i}`}
              className="rounded-[22%]"
              style={{
                width: u(36),
                height: u(36),
                background: i === 0 ? CORAL : LAV,
                opacity: 0.95,
              }}
              initial={{ scale: 0 }}
              animate={{ scale: shown ? 1 : 0 }}
              transition={{ duration: 0.3, delay: 0.03 * i, ease }}
            />
          ))}
        </div>
      </div>
      <div
        className={`overflow-hidden rounded-full ${c.track}`}
        style={{ height: u(16), marginTop: u(26) }}
        aria-hidden
      >
        <motion.div
          className="h-full rounded-full bg-coral"
          initial={false}
          animate={{ width: shown ? `${o.value}%` : "0%" }}
          transition={{ duration: 0.9, ease }}
        />
      </div>
    </div>
  );
}

function RingChart({
  chart,
  shown,
}: {
  chart: Extract<Chart, { type: "ring" }>;
  shown: boolean;
}) {
  const c = C(useDark());
  return (
    <div className="flex items-center" style={{ gap: u(44), marginTop: u(6) }}>
      <div
        className="relative shrink-0"
        style={{ width: u(270), height: u(270) }}
      >
        <svg
          viewBox="0 0 100 100"
          className="h-full w-full -rotate-90"
          aria-hidden
        >
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke={c.ringTrack}
            strokeWidth="9"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke={CORAL}
            strokeWidth="9"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: shown ? chart.value / 100 : 0 }}
            transition={{ duration: 1.4, ease, delay: 0.3 }}
          />
        </svg>
        <span
          className={`absolute inset-0 flex items-center justify-center font-bold ${c.fg} ${HEAD}`}
          style={{ fontSize: u(62), letterSpacing: "-0.04em" }}
        >
          <Count to={chart.value} run={shown} />
          %+
        </span>
      </div>
      <p className={c.body} style={{ fontSize: u(38), lineHeight: 1.3 }}>
        {chart.label}
      </p>
    </div>
  );
}

function SwitchChart({ chart }: { chart: Extract<Chart, { type: "switch" }> }) {
  const [sel, setSel] = useState(0);
  return (
    <div style={{ marginTop: u(10) }}>
      <div className="flex items-center" style={{ gap: u(20) }}>
        {chart.prompt && (
          <span className={`text-coral ${HAND}`} style={{ fontSize: u(46) }}>
            {chart.prompt}:
          </span>
        )}
        <Segmented
          options={chart.options.map((x) => x.label)}
          value={sel}
          onChange={setSel}
        />
      </div>
      <div style={{ height: u(96), marginTop: u(16) }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={sel}
            className={`text-coral ${HAND}`}
            style={{ fontSize: u(78), lineHeight: 1.1 }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {chart.options[sel].result}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

function BalanceChart({
  chart,
  shown,
}: {
  chart: Extract<Chart, { type: "balance" }>;
  shown: boolean;
}) {
  const c = C(useDark());
  const [tipped, setTipped] = useState(false);
  const beam = c.fg.includes("f6f0e8") ? "#f6f0e8" : "#3a1f55";
  return (
    <div>
      <div className="relative" style={{ height: u(250) }} aria-hidden>
        <div
          className="absolute"
          style={{
            left: "50%",
            bottom: u(14),
            width: 0,
            height: 0,
            marginLeft: u(-34),
            borderLeft: `${u(34)} solid transparent`,
            borderRight: `${u(34)} solid transparent`,
            borderBottom: `${u(100)} solid ${beam}`,
            opacity: 0.35,
          }}
        />
        <motion.div
          className="absolute"
          style={{
            left: u(10),
            right: u(10),
            bottom: u(104),
            height: u(12),
            borderRadius: 999,
            background: beam,
          }}
          initial={false}
          animate={{ rotate: shown && tipped ? 7 : 0 }}
          transition={{ type: "spring", stiffness: 70, damping: 9 }}
        >
          <span
            className="absolute rounded-[16%]"
            style={{
              left: u(40),
              bottom: "100%",
              width: u(54),
              height: u(54),
              background: LAV,
            }}
          />
          <motion.span
            className="absolute rounded-[10%]"
            style={{
              right: u(30),
              bottom: "100%",
              width: u(116),
              height: u(116),
              background: CORAL,
              originY: 1,
            }}
            initial={false}
            animate={{ scale: shown ? 1 : 0 }}
            transition={{ duration: 0.6, ease, delay: 0.5 }}
          />
        </motion.div>
      </div>
      <div className="flex items-start justify-between" style={{ gap: u(30) }}>
        <p className={c.sub} style={{ fontSize: u(28), maxWidth: u(300) }}>
          {chart.left}
        </p>
        <p
          className={`${c.fg} text-right font-semibold`}
          style={{ fontSize: u(28), maxWidth: u(380) }}
        >
          {chart.right}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setTipped((t) => !t)}
        className="mt-[1.4cqw] rounded-full border-2 border-coral font-semibold text-coral transition-transform active:scale-95"
        style={{
          fontSize: u(30),
          padding: `${u(12)} ${u(32)}`,
          marginTop: u(18),
        }}
      >
        {tipped ? "Weigh it again" : (chart.prompt ?? "Tap to weigh it")}
      </button>
    </div>
  );
}

function CountChart({
  chart,
  shown,
}: {
  chart: Extract<Chart, { type: "count" }>;
  shown: boolean;
}) {
  const c = C(useDark());
  return (
    <div>
      <p
        className={`font-bold text-coral ${HEAD}`}
        style={{ fontSize: u(150), lineHeight: 1, letterSpacing: "-0.05em" }}
      >
        <Count to={chart.value} run={shown} />
        <span style={{ fontSize: u(60), letterSpacing: "-0.02em" }}>
          {chart.suffix}
        </span>
      </p>
      <p className={c.sub} style={{ fontSize: u(30), marginTop: u(8) }}>
        {chart.label}
      </p>
      <div
        className="flex flex-wrap"
        style={{ gap: u(7), marginTop: u(18) }}
        aria-hidden
      >
        {Array.from({ length: chart.value }, (_, i) => (
          <motion.span
            key={i}
            className="rounded-full"
            style={{
              width: u(15),
              height: u(15),
              background: i === chart.value - 1 ? CORAL : LAV,
            }}
            initial={false}
            animate={{ scale: shown ? 1 : 0 }}
            transition={{ duration: 0.25, delay: shown ? 0.4 + i * 0.015 : 0 }}
          />
        ))}
      </div>
    </div>
  );
}

function QuestionSlide({
  s,
  shown,
  index,
  total,
}: SlideProps<Extract<Slide, { kind: "question" }>>) {
  const dark = s.dark ?? true;
  const c = C(dark);
  return (
    <Frame
      dark={dark}
      badge="Question"
      badgeTone="lav"
      index={index}
      total={total}
    >
      <div
        className="flex flex-1 flex-col justify-center"
        style={{ gap: u(30), paddingBottom: u(20) }}
      >
        <Rise show={shown}>
          <p
            className="font-serif text-coral"
            style={{ fontSize: u(64), lineHeight: 1 }}
          >
            {s.n}
          </p>
          <h3
            className={`${c.fg} ${HEAD}`}
            style={{
              fontSize: u(88),
              lineHeight: 0.98,
              letterSpacing: "-0.05em",
              marginTop: u(10),
            }}
          >
            {s.q}
          </h3>
        </Rise>

        {s.chart && (
          <Rise show={shown} delay={0.35}>
            {s.chart.type === "jars" && (
              <JarsChart chart={s.chart} shown={shown} />
            )}
            {s.chart.type === "ring" && (
              <RingChart chart={s.chart} shown={shown} />
            )}
            {s.chart.type === "switch" && <SwitchChart chart={s.chart} />}
            {s.chart.type === "balance" && (
              <BalanceChart chart={s.chart} shown={shown} />
            )}
            {s.chart.type === "count" && (
              <CountChart chart={s.chart} shown={shown} />
            )}
          </Rise>
        )}

        <Rise show={shown} delay={0.5}>
          <p
            className="font-bold text-coral"
            style={{ fontSize: u(44), lineHeight: 1.2 }}
          >
            {s.headline}
          </p>
          {s.body && (
            <p
              className={c.body}
              style={{ fontSize: u(36), lineHeight: 1.42, marginTop: u(20) }}
            >
              {rich(s.body)}
            </p>
          )}
          {s.groups && (
            <div
              className="flex flex-col"
              style={{ marginTop: u(22), gap: u(26) }}
            >
              {s.groups.map((g, gi) => (
                <ul key={gi} className="flex flex-col" style={{ gap: u(10) }}>
                  {g.map((line, li) => (
                    <motion.li
                      key={line}
                      className={c.body}
                      style={{ fontSize: u(40), lineHeight: 1.3 }}
                      initial={false}
                      animate={
                        shown ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }
                      }
                      transition={{
                        duration: 0.5,
                        ease,
                        delay: shown ? 0.7 + gi * 0.9 + li * 0.22 : 0,
                      }}
                    >
                      {line}
                    </motion.li>
                  ))}
                </ul>
              ))}
            </div>
          )}
        </Rise>
      </div>

      {s.note && (
        <Rise
          show={shown}
          delay={1.2}
          className={`absolute text-coral ${HAND}`}
          style={{
            right: u(100),
            bottom: u(-14),
            width: u(480),
            fontSize: u(54),
            lineHeight: 1.08,
            rotate: "-4deg",
          }}
        >
          {s.note}
        </Rise>
      )}
    </Frame>
  );
}

function ShareButton({ post }: { post: Post }) {
  const [done, setDone] = useState(false);
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: post.seoTitle, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setDone(true);
      setTimeout(() => setDone(false), 2200);
    } catch {
      /* the visitor closed the share sheet */
    }
  };
  return (
    <button
      type="button"
      onClick={share}
      className="rounded-full bg-coral font-semibold text-[#2d1642] transition-transform active:scale-95"
      style={{ fontSize: u(32), padding: `${u(20)} ${u(44)}` }}
    >
      {done ? "Link copied" : "Share this"}
    </button>
  );
}

function TakeawaySlide({
  s,
  shown,
  index,
  total,
  post,
}: SlideProps<Extract<Slide, { kind: "takeaway" }>>) {
  const dark = s.dark ?? true;
  const c = C(dark);
  return (
    <Frame
      dark={dark}
      badge="The takeaway"
      badgeTone="coral"
      index={index}
      total={total}
    >
      <div
        className="flex flex-1 flex-col items-center justify-center text-center"
        style={{ gap: u(36), paddingBottom: u(40) }}
      >
        {s.lines.map((line, i) => (
          <Rise key={line} show={shown} delay={0.15 + i * 0.5}>
            <p
              className={`${c.fg} ${bigFont(post)}`}
              style={{
                fontSize: u(post.heavy ? 84 : 90),
                lineHeight: 1.12,
                letterSpacing: post.heavy ? "-0.03em" : "-0.045em",
              }}
            >
              {rich(line, dark)}
            </p>
          </Rise>
        ))}
        <Rise show={shown} delay={1.3}>
          {s.text && (
            <p
              className={`mx-auto ${c.body}`}
              style={{ fontSize: u(36), lineHeight: 1.4, maxWidth: u(820) }}
            >
              {s.text}
            </p>
          )}
          <p
            className={`text-coral ${HAND}`}
            style={{
              fontSize: u(54),
              lineHeight: 1.1,
              marginTop: s.text ? u(24) : 0,
            }}
          >
            {s.note}
          </p>
        </Rise>
        <Rise
          show={shown}
          delay={1.6}
          className="flex flex-wrap items-center justify-center"
          style={{ gap: u(18) }}
        >
          <ShareButton post={post} />
          <a
            href={post.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-full border-2 font-semibold transition-colors ${
              dark
                ? "border-white/30 text-[#f6f0e8] hover:border-white/70"
                : "border-[#3a1f55]/30 text-[#3a1f55] hover:border-[#3a1f55]/70"
            }`}
            style={{ fontSize: u(32), padding: `${u(18)} ${u(40)}` }}
          >
            See it on LinkedIn
          </a>
        </Rise>
      </div>
    </Frame>
  );
}

function SlideView(props: SlideProps<Slide>) {
  const { s } = props;
  switch (s.kind) {
    case "cover":
      return <CoverSlide {...props} s={s} />;
    case "timeline":
      return <TimelineSlide {...props} s={s} />;
    case "reveal":
      return <RevealSlide {...props} s={s} />;
    case "stack":
      return <StackSlide {...props} s={s} />;
    case "question":
      return <QuestionSlide {...props} s={s} />;
    case "takeaway":
      return <TakeawaySlide {...props} s={s} />;
  }
}

/* ---------- the swipeable reader ---------- */

export function Story({ post }: { post: Post }) {
  const reduce = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(new Set());
  const total = post.slides.length;

  const markSeen = useCallback((i: number) => {
    setSeen((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));
  }, []);

  // the cover animates in once the page is ready
  useEffect(() => markSeen(0), [markSeen]);

  const onScroll = () => {
    const el = scroller.current;
    if (!el || !el.clientWidth) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    setActive(i);
    markSeen(i);
  };

  const goTo = (i: number) => {
    const el = scroller.current;
    if (!el) return;
    const next = Math.max(0, Math.min(total - 1, i));
    el.scrollTo({
      left: next * el.clientWidth,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(active + 1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(active - 1);
    }
  };

  const arrow =
    "absolute top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-card text-plum shadow-[0_10px_24px_-12px_rgba(26,11,42,0.4)] transition hover:-translate-y-[55%] hover:border-plum disabled:pointer-events-none disabled:opacity-30 md:flex";

  return (
    <div className="w-full">
      <div className="relative">
        <div
          ref={scroller}
          onScroll={onScroll}
          onKeyDown={onKey}
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label={`${post.title}: swipe through ${total} slides`}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-[26px] shadow-[0_30px_60px_-30px_rgba(26,11,42,0.55)] outline-none ring-plum/40 focus-visible:ring-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {post.slides.map((slide, i) => (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${total}`}
              className="relative aspect-[4/5] w-full shrink-0 snap-center [container-type:inline-size]"
            >
              <SlideView
                s={slide}
                shown={seen.has(i)}
                index={i}
                total={total}
                post={post}
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => goTo(active - 1)}
          disabled={active === 0}
          className={`${arrow} -left-[68px]`}
        >
          <Chevron dir="left" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => goTo(active + 1)}
          disabled={active === total - 1}
          className={`${arrow} -right-[68px]`}
        >
          <Chevron dir="right" />
        </button>
      </div>

      {/* progress: tap a bar to jump */}
      <div
        className="mt-5 flex items-center gap-1.5"
        role="tablist"
        aria-label="Slides"
      >
        {post.slides.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => goTo(i)}
            className="group flex h-6 flex-1 items-center"
          >
            <span
              className={`h-1.5 w-full rounded-full transition-colors duration-300 ${
                i === active
                  ? "bg-coral"
                  : i < active
                    ? "bg-plum/60"
                    : "bg-line group-hover:bg-faint/50"
              }`}
            />
          </button>
        ))}
      </div>
      <p className="mt-2 text-center font-mono text-[12px] uppercase tracking-[0.12em] text-faint">
        <span className="md:hidden">Swipe</span>
        <span className="hidden md:inline">
          Swipe, tap the arrows or use ← →
        </span>
      </p>
    </div>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}
