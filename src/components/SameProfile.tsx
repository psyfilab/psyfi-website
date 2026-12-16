"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import {
    motion,
    useMotionValue,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const STEPS = ["Sign-up", "KYC", "Consent", "First transaction"];

function stepLabel(p: number) {
    if (p < 0.05) return "Scroll";
    if (p > 0.9) return "Complete";
    return STEPS[Math.min(3, Math.floor(p * 4.2))];
}

const CUSTOMER_FACTS = ["Income band", "Age band", "Credit history"];

/** Gap between the top of the screen and the pinned block (just under the site header). */
const PIN_TOP = 92;
/** How much scrolling it takes to play the whole story. Raise it for a slower, longer pin. */
const PIN_SCROLL_VH = 130;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Two customers, identical on paper. On a big enough screen the whole block (heading,
 * paragraph and illustration) pins to the screen and the page waits while you scroll:
 * every scroll draws the two journeys a little further, left to right. One completes,
 * the other stalls at Consent. After that the page carries on.
 * On small screens only the illustration pins, so nothing gets cut off.
 *
 * `header` is the heading block shown above the illustration.
 */
export function SameProfile({ header }: { header: ReactNode }) {
    const reduce = useReducedMotion();
    const outerRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const spacerRef = useRef<HTMLDivElement>(null);
    const clipId = `same-profile-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

    // "all" = heading + illustration pin together, "panel" = only the illustration pins
    const [mode, setMode] = useState<"all" | "panel">("panel");
    const [scale, setScale] = useState(1);

    // 0 = nothing drawn, 1 = fully drawn, driven by scrolling while pinned
    const raw = useMotionValue(reduce ? 1 : 0);
    const progress = useSpring(raw, { stiffness: 130, damping: 30, mass: 0.5 });

    const sync = () => {
        if (reduce) return;
        const outer = outerRef.current;
        const spacer = spacerRef.current;
        if (!outer || !spacer) return;
        const top = outer.getBoundingClientRect().top;
        raw.set(clamp01((PIN_TOP - top) / Math.max(1, spacer.offsetHeight)));
    };

    // Decide what pins. If heading + illustration fit on screen (shrinking them a little on
    // shorter screens), they pin together; otherwise only the illustration pins.
    useEffect(() => {
        if (reduce) return;
        const measure = () => {
            const total =
                (headerRef.current?.offsetHeight ?? 0) +
                40 +
                (panelRef.current?.offsetHeight ?? 0);
            const avail = window.innerHeight - PIN_TOP - 12;
            const k = total > 0 ? Math.min(1, avail / total) : 1;
            const all = window.innerWidth >= 1024 && k >= 0.8;
            setMode(all ? "all" : "panel");
            setScale(all ? k : 1);
            sync();
        };
        measure();
        window.addEventListener("resize", measure);
        const ro = new ResizeObserver(measure);
        if (headerRef.current) ro.observe(headerRef.current);
        if (panelRef.current) ro.observe(panelRef.current);
        return () => {
            window.removeEventListener("resize", measure);
            ro.disconnect();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [reduce, mode]);

    const { scrollY } = useScroll();
    useMotionValueEvent(scrollY, "change", sync);

    const clipWidth = useTransform(progress, (p) => 40 + (reduce ? 1 : p) * 640);
    const label = useTransform(progress, (p) => stepLabel(reduce ? 1 : p));
    const capOpacity = useTransform(progress, [0.72, 0.9], [0, 1]);
    const capY = useTransform(progress, [0.72, 0.9], [8, 0]);
    const edgeOpacity = useTransform(
        progress,
        [0, 0.04, 0.92, 1],
        [0, 0.45, 0.45, 0],
    );

    const panel = (
        <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-8">
            {/* Two identical profiles */}
            <div className="grid grid-cols-2 content-start gap-3">
                {[1, 2].map((n) => (
                    <motion.div
                        key={n}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.55, ease, delay: (n - 1) * 0.12 }}
                        className="rounded-2xl border border-line bg-white p-4"
                    >
                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-plum">
                            Customer {n}
                        </p>
                        <ul className="mt-3 flex flex-col gap-2 text-[13.5px] text-[#3b2d4d]">
                            {CUSTOMER_FACTS.map((fact) => (
                                <li key={fact}>
                                    {fact}: <strong className="font-bold text-ink">same</strong>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>

            {/* The journey */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease, delay: 0.1 }}
                className="flex min-w-0 flex-col gap-2 rounded-[20px] bg-[#efebf4] p-4 sm:p-6"
            >
                <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-plum">
                    <span>One journey</span>
                    <motion.span>{label}</motion.span>
                </div>

                <svg
                    viewBox="0 0 680 270"
                    role="img"
                    aria-label="Two journey lines through Sign-up, KYC, Consent and First transaction. Customer 1 completes. Customer 2 stalls at Consent."
                    className="block h-auto w-full"
                >
                    <defs>
                        <clipPath id={clipId}>
                            <motion.rect x={0} y={0} height={270} width={clipWidth} />
                        </clipPath>
                    </defs>

                    {/* stage labels */}
                    <g
                        className="font-mono text-[20px] text-plum sm:text-[12px]"
                        fill="currentColor"
                        letterSpacing={1.2}
                        textAnchor="middle"
                    >
                        <text x={60} y={34}>
                            SIGN-UP
                        </text>
                        <text x={240} y={34}>
                            KYC
                        </text>
                        <text x={420} y={34}>
                            CONSENT
                        </text>
                        <text x={620} y={34}>
                            FIRST TXN
                        </text>
                    </g>
                    <g
                        className="font-mono text-[15px] sm:text-[10px]"
                        fill="#7A5C8F"
                        letterSpacing={1.2}
                    >
                        <text x={60} y={96}>
                            CUSTOMER 1
                        </text>
                        <text x={60} y={196}>
                            CUSTOMER 2
                        </text>
                    </g>

                    {/* empty track */}
                    <g stroke="#D3C6DF" strokeWidth={2}>
                        <line x1={60} y1={120} x2={620} y2={120} />
                        <line x1={60} y1={220} x2={620} y2={220} />
                    </g>
                    <g fill="#EFEBF4" stroke="#CDBFD9" strokeWidth={2}>
                        {[60, 240, 420, 620].flatMap((x) => [
                            <circle key={`a${x}`} cx={x} cy={120} r={7} />,
                            <circle key={`b${x}`} cx={x} cy={220} r={7} />,
                        ])}
                    </g>

                    {/* the drawn journey, revealed left to right */}
                    <g clipPath={`url(#${clipId})`}>
                        <g className="text-plum" stroke="currentColor" fill="currentColor">
                            <line x1={60} y1={120} x2={620} y2={120} strokeWidth={3} />
                            <circle cx={60} cy={120} r={7} stroke="none" />
                            <circle cx={240} cy={120} r={7} stroke="none" />
                            <circle cx={420} cy={120} r={7} stroke="none" />
                            <circle cx={620} cy={120} r={9} stroke="none" />

                            <line x1={60} y1={220} x2={240} y2={220} strokeWidth={3} />
                            <circle cx={60} cy={220} r={7} stroke="none" />
                            <circle cx={240} cy={220} r={7} stroke="none" />
                        </g>

                        <line
                            x1={240}
                            y1={220}
                            x2={414}
                            y2={220}
                            stroke="#EE7867"
                            strokeWidth={3}
                            strokeDasharray="8 7"
                        />
                        {!reduce && (
                            <circle cx={420} cy={220} r={8} fill="#EE7867">
                                <animate
                                    attributeName="r"
                                    values="8;22"
                                    dur="1.9s"
                                    repeatCount="indefinite"
                                />
                                <animate
                                    attributeName="opacity"
                                    values="0.5;0"
                                    dur="1.9s"
                                    repeatCount="indefinite"
                                />
                            </circle>
                        )}
                        <circle cx={420} cy={220} r={8} fill="#EE7867" />
                        <text
                            x={420}
                            y={252}
                            textAnchor="middle"
                            className="font-mono text-[15px] text-plum sm:text-[10px]"
                            fill="currentColor"
                            letterSpacing={1}
                        >
                            STALLS
                        </text>
                    </g>

                    {/* soft leading edge while it draws */}
                    {!reduce && (
                        <motion.line
                            x1={clipWidth}
                            x2={clipWidth}
                            y1={50}
                            y2={250}
                            stroke="#EE7867"
                            strokeWidth={1.5}
                            strokeDasharray="3 5"
                            style={{ opacity: edgeOpacity }}
                        />
                    )}
                </svg>

                <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <motion.p
                        style={reduce ? undefined : { opacity: capOpacity, y: capY }}
                        className="text-[clamp(20px,2.2vw,28px)] font-semibold tracking-[-0.01em] text-ink [font-family:var(--font-heading)]"
                    >
                        Same profile. Different behaviour.
                    </motion.p>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-plum">
                        Illustrative
                    </span>
                </div>
            </motion.div>
        </div>
    );

    const headerEl = <div ref={headerRef}>{header}</div>;

    return (
        <>
            {mode === "panel" && headerEl}
            <div
                ref={outerRef}
                className={`relative ${mode === "panel" ? "mt-14" : ""}`}
            >
                <div
                    style={
                        reduce
                            ? undefined
                            : {
                                position: "sticky",
                                top: PIN_TOP,
                                transform: scale < 1 ? `scale(${scale})` : undefined,
                                transformOrigin: "top center",
                            }
                    }
                >
                    {mode === "all" && headerEl}
                    <div ref={panelRef} className={mode === "all" ? "mt-8 xl:mt-10" : ""}>
                        {panel}
                    </div>
                </div>
                {/* scroll room: everything above stays pinned while this passes by */}
                {!reduce && (
                    <div
                        ref={spacerRef}
                        aria-hidden
                        style={{ height: `${PIN_SCROLL_VH}vh` }}
                    />
                )}
            </div>
        </>
    );
}