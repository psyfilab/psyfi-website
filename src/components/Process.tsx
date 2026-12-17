"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
    AnimatePresence,
    motion,
    useInView,
    useReducedMotion,
} from "motion/react";
import { Container } from "./Container";
import { useDiagnostic } from "./DiagnosticModal";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/*  Animated titles                                                    */
/* ------------------------------------------------------------------ */

/** CONNECT: the letters start spread apart and snap together (replays on hover). */
function ConnectTitle({ trigger }: { trigger: number }) {
    const word = "CONNECT";
    return (
        <motion.span
            aria-label="Connect"
            key={trigger}
            className="inline-block"
            initial="apart"
            whileInView="together"
            viewport={{ once: true, margin: "-60px" }}
        >
            {word.split("").map((ch, i) => (
                <motion.span
                    key={i}
                    aria-hidden
                    className="inline-block"
                    variants={{
                        apart: { x: (i - 3) * 22, opacity: 0 },
                        together: {
                            x: 0,
                            opacity: 1,
                            transition: {
                                duration: 0.9,
                                ease,
                                delay: 0.1 + Math.abs(i - 3) * 0.05,
                            },
                        },
                    }}
                >
                    {ch}
                </motion.span>
            ))}
        </motion.span>
    );
}

/** MEASURE: a scanning line sweeps across and lights each letter as it passes. */
function MeasureTitle() {
    const reduce = useReducedMotion();
    const word = "MEASURE";
    const D = 3.6;
    return (
        <span aria-label="Measure" className="relative inline-block">
            {word.split("").map((ch, i) => {
                const f = 0.02 + i * 0.075;
                return (
                    <span key={i} aria-hidden className="relative inline-block">
                        {ch}
                        {/* coral copy of the letter that fades in while the scan line passes */}
                        {!reduce && (
                            <motion.span
                                className="absolute inset-0 text-coral dark:text-[#b83d28]"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: [0, 0, 1, 0, 0] }}
                                transition={{
                                    duration: D,
                                    repeat: Infinity,
                                    ease: "linear",
                                    times: [0, f, f + 0.05, f + 0.2, 1],
                                }}
                            >
                                {ch}
                            </motion.span>
                        )}
                    </span>
                );
            })}
            {!reduce && (
                <motion.span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-[-4px] w-[2px] rounded-full bg-coral shadow-[0_0_12px_2px_rgba(238,120,103,0.8)]"
                    initial={{ left: "0%", opacity: 0 }}
                    animate={{
                        left: ["0%", "0%", "100%", "100%"],
                        opacity: [0, 1, 1, 0],
                    }}
                    transition={{
                        duration: D,
                        repeat: Infinity,
                        ease: "linear",
                        times: [0, 0.02, 0.58, 0.62],
                    }}
                />
            )}
        </span>
    );
}

/** TEST: flips between version A and version B, like a live experiment. */
function TestTitle() {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { margin: "-60px" });
    const [b, setB] = useState(false);

    useEffect(() => {
        if (reduce || !inView) return;
        const id = setInterval(() => setB((v) => !v), 1900);
        return () => clearInterval(id);
    }, [reduce, inView]);

    return (
        <span ref={ref} aria-label="Test" className="inline-flex items-start gap-2">
            <span aria-hidden className="relative inline-block min-w-[2.4ch]">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                        key={b ? "b" : "a"}
                        className={`inline-block ${b ? "italic text-coral dark:text-[#b83d28]" : "text-onplum"}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.28, ease }}
                    >
                        TEST
                    </motion.span>
                </AnimatePresence>
            </span>
            <span
                aria-hidden
                className="mt-1 inline-flex size-5 items-center justify-center rounded-md border border-onplum/30 font-mono text-[11px] font-bold leading-none text-onplum/80"
            >
                {b ? "B" : "A"}
            </span>
        </span>
    );
}

/** LEARN: the letters hop in a climbing staircase, each a little higher than the last. */
function LearnTitle() {
    const reduce = useReducedMotion();
    const word = "LEARN";
    return (
        <span aria-label="Learn" className="inline-block">
            {word.split("").map((ch, i) => (
                <motion.span
                    key={i}
                    aria-hidden
                    className="relative inline-block"
                    animate={reduce ? undefined : { y: [0, 0, -(4 + i * 3), 0, 0] }}
                    transition={{
                        duration: 3.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        times: [0, 0.04 + i * 0.1, 0.12 + i * 0.1, 0.22 + i * 0.1, 1],
                    }}
                >
                    {ch}
                    {!reduce && (
                        <motion.span
                            className="absolute inset-0 text-coral dark:text-[#b83d28]"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 0, 1, 0, 0] }}
                            transition={{
                                duration: 3.4,
                                repeat: Infinity,
                                ease: "easeInOut",
                                times: [0, 0.04 + i * 0.1, 0.12 + i * 0.1, 0.22 + i * 0.1, 1],
                            }}
                        >
                            {ch}
                        </motion.span>
                    )}
                </motion.span>
            ))}
        </span>
    );
}

/* ------------------------------------------------------------------ */
/*  Moving shapes (all drawn in a 200 x 200 box)                       */
/* ------------------------------------------------------------------ */

const svgCls = "block size-full overflow-visible text-onplum";

/** CONNECT: four sources send signals into one hub. */
function ConnectShape() {
    const reduce = useReducedMotion();
    const nodes = [
        { x: 30, y: 52 },
        { x: 170, y: 46 },
        { x: 38, y: 158 },
        { x: 164, y: 154 },
    ];
    return (
        <svg viewBox="0 0 200 200" className={svgCls} aria-hidden>
            <defs>
                <linearGradient id="proc-hub" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#ee7867" />
                    <stop offset="1" stopColor="#b8456a" />
                </linearGradient>
            </defs>

            {/* slow outer ring */}
            <g>
                <circle
                    cx="100"
                    cy="100"
                    r="86"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.16"
                    strokeDasharray="2 7"
                />
                {!reduce && (
                    <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from="0 100 100"
                        to="360 100 100"
                        dur="40s"
                        repeatCount="indefinite"
                    />
                )}
            </g>

            {nodes.map((n, i) => (
                <g key={i}>
                    <line
                        x1={n.x}
                        y1={n.y}
                        x2="100"
                        y2="100"
                        stroke="currentColor"
                        strokeOpacity="0.28"
                        strokeWidth="1.5"
                    />
                    {/* signal travelling into the hub */}
                    {!reduce && (
                        <circle r="3.6" fill="currentColor">
                            <animateMotion
                                dur="2.6s"
                                begin={`${i * 0.65}s`}
                                repeatCount="indefinite"
                                path={`M${n.x} ${n.y} L100 100`}
                                keyPoints="0;1"
                                keyTimes="0;1"
                                calcMode="linear"
                            />
                            <animate
                                attributeName="opacity"
                                values="0;1;1;0"
                                keyTimes="0;0.15;0.8;1"
                                dur="2.6s"
                                begin={`${i * 0.65}s`}
                                repeatCount="indefinite"
                            />
                        </circle>
                    )}
                    <circle
                        cx={n.x}
                        cy={n.y}
                        r="9"
                        style={{ fill: "var(--c-node)" }}
                        stroke="currentColor"
                        strokeOpacity="0.7"
                        strokeWidth="1.5"
                    />
                    <circle cx={n.x} cy={n.y} r="3.2" fill="currentColor" />
                </g>
            ))}

            {/* hub */}
            {!reduce && (
                <circle
                    cx="100"
                    cy="100"
                    r="20"
                    fill="none"
                    stroke="#ee7867"
                    strokeWidth="1.5"
                >
                    <animate
                        attributeName="r"
                        values="20;42"
                        dur="2.6s"
                        repeatCount="indefinite"
                    />
                    <animate
                        attributeName="opacity"
                        values="0.7;0"
                        dur="2.6s"
                        repeatCount="indefinite"
                    />
                </circle>
            )}
            <circle cx="100" cy="100" r="20" fill="url(#proc-hub)" />
            <circle cx="100" cy="100" r="7" fill="#fff" fillOpacity="0.92" />
        </svg>
    );
}

/** MEASURE: a gauge needle swings while a row of bars shows one group staying low. */
function MeasureShape() {
    const reduce = useReducedMotion();
    const D = "4.2s";
    const spline = "0.45 0 0.25 1;0.45 0 0.25 1";
    const bars = [
        { x: 34, h: [34, 52, 34], coral: false },
        { x: 54, h: [48, 30, 48], coral: false },
        { x: 74, h: [26, 58, 26], coral: false },
        { x: 94, h: [14, 16, 14], coral: true },
        { x: 114, h: [52, 38, 52], coral: false },
        { x: 134, h: [40, 60, 40], coral: false },
        { x: 154, h: [30, 44, 30], coral: false },
    ];
    const base = 190;
    return (
        <svg viewBox="0 0 200 200" className={svgCls} aria-hidden>
            {/* gauge */}
            <path
                d="M34 98 A66 66 0 0 1 166 98"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.16"
                strokeWidth="9"
                strokeLinecap="round"
            />
            <path
                d="M34 98 A66 66 0 0 1 166 98"
                fill="none"
                stroke="#ee7867"
                strokeWidth="9"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={reduce ? 0.3 : 0.94}
            >
                {!reduce && (
                    <animate
                        attributeName="stroke-dashoffset"
                        values="0.94;0.2;0.94"
                        keyTimes="0;0.5;1"
                        calcMode="spline"
                        keySplines={spline}
                        dur={D}
                        repeatCount="indefinite"
                    />
                )}
            </path>
            {/* ticks */}
            <g stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5">
                {[-72, -36, 0, 36, 72].map((a) => (
                    <line
                        key={a}
                        x1="100"
                        y1="22"
                        x2="100"
                        y2="29"
                        transform={`rotate(${a} 100 98)`}
                    />
                ))}
            </g>
            {/* needle */}
            <g transform={reduce ? "rotate(40 100 98)" : undefined}>
                <line
                    x1="100"
                    y1="98"
                    x2="100"
                    y2="48"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
                {!reduce && (
                    <animateTransform
                        attributeName="transform"
                        type="rotate"
                        values="-80 100 98;50 100 98;-80 100 98"
                        keyTimes="0;0.5;1"
                        calcMode="spline"
                        keySplines={spline}
                        dur={D}
                        repeatCount="indefinite"
                    />
                )}
            </g>
            <circle cx="100" cy="98" r="6.5" fill="currentColor" />
            <circle cx="100" cy="98" r="2.6" fill="#b8456a" />

            {/* group bars */}
            <line
                x1="26"
                y1={base}
                x2="174"
                y2={base}
                stroke="currentColor"
                strokeOpacity="0.25"
            />
            {bars.map((b) => (
                <rect
                    key={b.x}
                    x={b.x}
                    width="12"
                    rx="3"
                    fill={b.coral ? "#ee7867" : "currentColor"}
                    fillOpacity={b.coral ? 1 : 0.78}
                    y={base - b.h[0]}
                    height={b.h[0]}
                >
                    {!reduce && (
                        <>
                            <animate
                                attributeName="height"
                                values={b.h.join(";")}
                                keyTimes="0;0.5;1"
                                calcMode="spline"
                                keySplines={spline}
                                dur={D}
                                repeatCount="indefinite"
                            />
                            <animate
                                attributeName="y"
                                values={b.h.map((h) => base - h).join(";")}
                                keyTimes="0;0.5;1"
                                calcMode="spline"
                                keySplines={spline}
                                dur={D}
                                repeatCount="indefinite"
                            />
                        </>
                    )}
                </rect>
            ))}
        </svg>
    );
}

/** TEST: two versions of a screen; users split between them and version B wins. */
function TestShape() {
    const reduce = useReducedMotion();
    const D = "5s";
    const cycle = (vals: string, times = "0;0.3;0.45;0.88;1") => ({
        values: vals,
        keyTimes: times,
        dur: D,
        repeatCount: "indefinite" as const,
    });
    return (
        <svg viewBox="0 0 200 200" className={svgCls} aria-hidden>
            <defs>
                <linearGradient id="proc-win" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#ee7867" />
                    <stop offset="1" stopColor="#b8456a" />
                </linearGradient>
            </defs>

            {/* users splitting into two groups */}
            {!reduce &&
                [0, 1, 2, 3].map((i) => {
                    const toB = i % 2 === 1;
                    const tx = toB ? 144 : 56;
                    return (
                        <circle key={i} r="3" fill="currentColor">
                            <animateMotion
                                dur="1.6s"
                                begin={`${i * 0.4}s`}
                                repeatCount="indefinite"
                                path={`M100 8 C100 26, ${tx} 18, ${tx} 46`}
                            />
                            <animate
                                attributeName="opacity"
                                values="0;1;1;0"
                                keyTimes="0;0.15;0.8;1"
                                dur="1.6s"
                                begin={`${i * 0.4}s`}
                                repeatCount="indefinite"
                            />
                        </circle>
                    );
                })}

            {[
                { x: 18, label: "A" },
                { x: 108, label: "B" },
            ].map((p) => {
                const isB = p.label === "B";
                return (
                    <g key={p.label}>
                        <rect
                            x={p.x}
                            y="48"
                            width="74"
                            height="112"
                            rx="12"
                            fill="currentColor"
                            fillOpacity="0.07"
                            stroke="currentColor"
                            strokeOpacity="0.38"
                            strokeWidth="1.5"
                        />
                        <text
                            x={p.x + 10}
                            y="66"
                            fill="currentColor"
                            fillOpacity="0.8"
                            fontSize="11"
                            fontWeight="700"
                            fontFamily="ui-monospace, monospace"
                        >
                            {p.label}
                        </text>
                        {[78, 90].map((y, k) => (
                            <rect
                                key={y}
                                x={p.x + 10}
                                y={y}
                                width={k === 0 ? 54 : 38}
                                height="5"
                                rx="2.5"
                                fill="currentColor"
                                fillOpacity="0.3"
                            />
                        ))}
                        {/* call-to-action; version B's grows */}
                        <rect
                            x={p.x + 10}
                            y="126"
                            width={isB ? 54 : 30}
                            height="20"
                            rx="6"
                            fill={isB ? "#ee7867" : "currentColor"}
                            fillOpacity={isB ? 1 : 0.5}
                        >
                            {isB && !reduce && (
                                <animate
                                    attributeName="width"
                                    {...cycle("30;30;54;54;30", "0;0.2;0.45;0.88;1")}
                                />
                            )}
                        </rect>
                    </g>
                );
            })}

            {/* winner highlight on B */}
            <rect
                x="108"
                y="48"
                width="74"
                height="112"
                rx="12"
                fill="none"
                stroke="#ee7867"
                strokeWidth="2.5"
                opacity={reduce ? 1 : 0}
            >
                {!reduce && <animate attributeName="opacity" {...cycle("0;0;1;1;0")} />}
            </rect>
            <g opacity={reduce ? 1 : 0}>
                <circle cx="178" cy="48" r="11" fill="url(#proc-win)" />
                <path
                    d="M172.5 48.5 L176.5 52.5 L183.5 44"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                {!reduce && (
                    <animate
                        attributeName="opacity"
                        {...cycle("0;0;1;1;0", "0;0.4;0.5;0.88;1")}
                    />
                )}
            </g>

            {/* split bar */}
            <rect
                x="18"
                y="176"
                width="164"
                height="6"
                rx="3"
                fill="currentColor"
                fillOpacity="0.14"
            />
            <rect
                x="18"
                y="176"
                height="6"
                rx="3"
                fill="#ee7867"
                width={reduce ? 110 : 82}
            >
                {!reduce && (
                    <animate
                        attributeName="width"
                        {...cycle("82;82;118;118;82", "0;0.2;0.45;0.88;1")}
                    />
                )}
            </rect>
        </svg>
    );
}

/** LEARN: every run adds a step; the curve climbs and each checkpoint lights up. */
function LearnShape() {
    const reduce = useReducedMotion();
    const D = "5.2s";
    const pts: [number, number][] = [
        [46, 150],
        [86, 125],
        [126, 92],
        [166, 55],
    ];
    const line = "M16 172 L46 150 L86 125 L126 92 L166 55 L186 36";
    const lit = [0.12, 0.27, 0.44, 0.61]; // when the line reaches each checkpoint
    return (
        <svg viewBox="0 0 200 200" className={svgCls} aria-hidden>
            {/* steps */}
            {pts.map(([x, y], i) => (
                <rect
                    key={i}
                    x={x - 16}
                    y={y + 8}
                    width="32"
                    height={186 - (y + 8)}
                    rx="6"
                    fill="currentColor"
                    fillOpacity={reduce ? 0.2 : 0.06}
                >
                    {!reduce && (
                        <animate
                            attributeName="fill-opacity"
                            values="0.06;0.06;0.24;0.24;0.06"
                            keyTimes={`0;${lit[i] - 0.04};${lit[i]};0.88;1`}
                            dur={D}
                            repeatCount="indefinite"
                        />
                    )}
                </rect>
            ))}
            <line
                x1="10"
                y1="186"
                x2="190"
                y2="186"
                stroke="currentColor"
                strokeOpacity="0.25"
            />

            <g>
                <path
                    d={line}
                    fill="none"
                    stroke="#ee7867"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset={reduce ? 0 : 1}
                >
                    {!reduce && (
                        <animate
                            attributeName="stroke-dashoffset"
                            values="1;0;0"
                            keyTimes="0;0.7;1"
                            dur={D}
                            repeatCount="indefinite"
                        />
                    )}
                </path>

                {pts.map(([x, y], i) => (
                    <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r="6"
                        style={{ fill: "var(--c-node)" }}
                        stroke="currentColor"
                        strokeWidth="2"
                        opacity={reduce ? 1 : 0.35}
                    >
                        {!reduce && (
                            <>
                                <animate
                                    attributeName="opacity"
                                    values="0.35;0.35;1;1;0.35"
                                    keyTimes={`0;${lit[i] - 0.03};${lit[i]};0.88;1`}
                                    dur={D}
                                    repeatCount="indefinite"
                                />
                                <animate
                                    attributeName="r"
                                    values="6;6;10;6;6"
                                    keyTimes={`0;${lit[i] - 0.03};${lit[i]};${lit[i] + 0.08};1`}
                                    dur={D}
                                    repeatCount="indefinite"
                                />
                            </>
                        )}
                    </circle>
                ))}

                {/* the leading spark */}
                {!reduce ? (
                    <circle r="6" fill="currentColor">
                        <animateMotion
                            dur={D}
                            repeatCount="indefinite"
                            path={line}
                            keyPoints="0;1;1"
                            keyTimes="0;0.7;1"
                            calcMode="linear"
                        />
                        <animate
                            attributeName="opacity"
                            values="1;1;0;0"
                            keyTimes="0;0.7;0.76;1"
                            dur={D}
                            repeatCount="indefinite"
                        />
                    </circle>
                ) : (
                    <circle cx="186" cy="36" r="6" fill="currentColor" />
                )}

                {!reduce && (
                    <animate
                        attributeName="opacity"
                        values="1;1;0;0"
                        keyTimes="0;0.86;0.98;1"
                        dur={D}
                        repeatCount="indefinite"
                    />
                )}
            </g>
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/*  Cards                                                              */
/* ------------------------------------------------------------------ */

const hi = "font-semibold text-coral dark:text-[#b83d28]";

type Step = {
    n: string;
    title: (hoverTick: number) => ReactNode;
    shape: ReactNode;
    body: ReactNode;
    /** staircase offset on wide screens */
    offset: string;
    /** optional small link under the text that opens the "Book a diagnostic" form */
    cta?: string;
};

const STEPS: Step[] = [
    {
        n: "01",
        title: (tick) => <ConnectTitle trigger={tick} />,
        shape: <ConnectShape />,
        body: (
            <>
                Start from what you already run:{" "}
                <span className={hi}>
                    your journey events, transactions and consent attempts.
                </span>{" "}
                Text today, with voice in development.
            </>
        ),
        offset: "xl:mt-0",
    },
    {
        n: "02",
        title: () => <MeasureTitle />,
        shape: <MeasureShape />,
        body: (
            <>
                See where each group of users stalls, and why.{" "}
                <span className={hi}>
                    Not one average funnel, but how each group actually decides.
                </span>
            </>
        ),
        offset: "xl:mt-8",
    },
    {
        n: "03",
        title: () => <TestTitle />,
        shape: <TestShape />,
        body: (
            <>
                Design a change for each group and run it against your current journey,{" "}
                <span className={hi}>
                    so you see what moves them before you scale it.
                </span>
            </>
        ),
        offset: "xl:mt-16",
    },
    {
        n: "04",
        title: () => <LearnTitle />,
        shape: <LearnShape />,
        body: (
            <>
                <span className={hi}>Every deployment sharpens the platform.</span>{" "}
                Partner data stays the partner&apos;s; what the platform keeps is
                aggregate and non-identifying.
            </>
        ),
        offset: "xl:mt-24",
        cta: "Counsel to check",
    },
];

function StepCard({ step, index }: { step: Step; index: number }) {
    const [hoverTick, setHoverTick] = useState(0);
    const { open } = useDiagnostic();

    return (
        <motion.article
            initial={{ opacity: 0, y: 44 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease, delay: (index % 2) * 0.12 }}
            onMouseEnter={() => setHoverTick((t) => t + 1)}
            className={`group relative flex flex-col overflow-hidden rounded-[28px] border border-onplum/10 bg-gradient-to-b from-plum to-deep p-6 shadow-[0_30px_60px_-32px_rgba(26,10,37,0.8)] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-coral/40 hover:shadow-[0_40px_70px_-30px_rgba(238,120,103,0.35)] md:p-7 ${step.offset}`}
        >
            {/* corner glow */}
            <span
                aria-hidden
                className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-coral/20 opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
            />

            <p className="relative font-mono text-[12px] font-bold tracking-[0.14em] text-onplum/50">
                STEP <span className="text-coral dark:text-[#b83d28]">{step.n}</span>
            </p>

            <h3 className="relative mt-4 text-[clamp(2rem,3vw,2.5rem)] font-bold uppercase leading-none tracking-[-0.02em] text-onplum [font-family:var(--font-heading)] xl:text-[clamp(1.75rem,2.5vw,2.25rem)]">
                {step.title(hoverTick)}
            </h3>

            <div className="relative mx-auto my-7 aspect-square w-full max-w-[200px] md:max-w-[210px]">
                {step.shape}
            </div>

            <p className="relative text-[15.5px] leading-[1.65] text-onplum/80">
                {step.body}
            </p>

            {step.cta && (
                <button
                    type="button"
                    onClick={open}
                    className="relative mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-coral/50 bg-coral/10 px-4 py-2 font-mono text-[11.5px] font-bold uppercase tracking-[0.12em] text-coral transition-colors dark:border-[#b83d28]/50 dark:text-[#b83d28] hover:border-coral hover:bg-coral hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
                >
                    {step.cta}
                    <span aria-hidden>&rarr;</span>
                </button>
            )}
        </motion.article>
    );
}

/* ------------------------------------------------------------------ */
/*  Progress rail (wide screens): plays 01 > 02 > 03 > 04 once when it    */
/*  scrolls into view, then stays lit                                   */
/* ------------------------------------------------------------------ */

const RAIL_AT = [0.125, 0.375, 0.625, 0.875];

function Rail() {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });
    // -1 = nothing lit yet, 0..3 = lit up to that step
    const [step, setStep] = useState(reduce ? 3 : -1);

    // plays once when it scrolls into view, then stays lit
    useEffect(() => {
        if (reduce || !inView) return;
        const id = setInterval(() => {
            setStep((s) => {
                if (s >= 3) {
                    clearInterval(id);
                    return s;
                }
                return s + 1;
            });
        }, 1700);
        return () => clearInterval(id);
    }, [reduce, inView]);

    const fill = step < 0 ? 0 : RAIL_AT[step];

    return (
        <div ref={ref} aria-hidden className="relative mt-16 hidden h-9 xl:block">
            <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-line" />
            <motion.div
                initial={false}
                animate={{ scaleX: fill }}
                transition={{ duration: step < 0 ? 0.5 : 1.3, ease }}
                className="absolute inset-x-0 top-1/2 h-[3px] origin-left -translate-y-1/2 rounded-full bg-gradient-to-r from-plum to-coral"
            />
            {STEPS.map((s, i) => {
                const on = step >= i;
                return (
                    <motion.span
                        key={s.n}
                        initial={false}
                        animate={{ scale: step === i ? [1, 1.28, 1] : 1 }}
                        transition={{
                            duration: 0.5,
                            ease,
                            delay: on && step === i ? 0.9 : 0,
                        }}
                        style={{ left: `${RAIL_AT[i] * 100}%` }}
                        className="absolute top-1/2 size-9 -translate-x-1/2 -translate-y-1/2"
                    >
                        {/* resting dot */}
                        <span className="absolute inset-0 flex items-center justify-center rounded-full border-2 border-edge bg-card font-mono text-[11px] font-bold text-cust">
                            {s.n}
                        </span>
                        {/* coral dot that fades in when this step lights up */}
                        <motion.span
                            initial={false}
                            animate={{ opacity: on ? 1 : 0 }}
                            transition={{
                                duration: 0.5,
                                ease,
                                delay: on && step === i ? 0.9 : 0,
                            }}
                            className="absolute inset-0 flex items-center justify-center rounded-full border-2 border-coral bg-coral font-mono text-[11px] font-bold text-white"
                        >
                            {s.n}
                        </motion.span>
                    </motion.span>
                );
            })}
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

export function Process() {
    return (
        <section
            id="process"
            aria-labelledby="process-heading"
            className="bg-page pb-24 pt-20 md:pt-28 lg:pb-40"
        >
            <Container>
                <Reveal y={16}>
                    <Eyebrow>Our process</Eyebrow>
                </Reveal>
                <Reveal delay={0.08}>
                    <h2
                        id="process-heading"
                        className="mt-5 text-[clamp(1.75rem,6vw,2.5rem)] font-bold leading-[1.12] lg:text-[clamp(1.75rem,3vw,2.6rem)] tracking-[-0.025em] text-ink [font-family:var(--font-heading)]"
                    >
                        <span className="block lg:whitespace-nowrap">
                            <span className="text-coral">Connect</span> what you already run.
                        </span>
                        <span className="block lg:whitespace-nowrap">
                            <span className="text-coral">Measure</span> where each group
                            stalls.
                        </span>
                        <span className="block lg:whitespace-nowrap">
                            <span className="text-coral">Test</span> what moves them forward.
                        </span>
                        <span className="block lg:whitespace-nowrap">
                            <span className="text-coral">Learn</span> from every deployment.
                        </span>
                    </h2>
                </Reveal>

                <Rail />

                <div className="mx-auto mt-12 grid max-w-[560px] grid-cols-1 items-start gap-6 md:max-w-[760px] md:grid-cols-2 xl:mt-8 xl:max-w-none xl:grid-cols-4">
                    {STEPS.map((step, i) => (
                        <StepCard key={step.n} step={step} index={i} />
                    ))}
                </div>
            </Container>
        </section>
    );
}