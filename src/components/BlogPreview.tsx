"use client";

import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import { Button } from "./Button";
import { Reveal } from "./Reveal";
import { POSTS } from "@/lib/posts";

const top = POSTS.slice(0, 3);
// newest post goes in the middle of the fan
const shown = top.length === 3 ? [top[1], top[0], top[2]] : top;
const mid = (shown.length - 1) / 2;

/* Cards start stacked, fan out when scrolled into view, spread wider on hover. */
const card: Variants = {
    rest: { x: "0%", y: 0, rotate: 0, scale: 0.94 },
    fan: (i: number) => ({
        x: `${(i - mid) * 32}%`,
        y: Math.abs(i - mid) * 16,
        rotate: (i - mid) * 9,
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 120,
            damping: 16,
            delay: 0.1 + i * 0.08,
        },
    }),
    spread: (i: number) => ({
        x: `${(i - mid) * 48}%`,
        y: Math.abs(i - mid) * 24,
        rotate: (i - mid) * 12,
        scale: 1,
        transition: { type: "spring", stiffness: 160, damping: 18 },
    }),
};

export function BlogPreview() {
    const latest = POSTS[0];
    if (!latest) return null;

    return (
        <section
            aria-labelledby="blog-preview-heading"
            className="overflow-hidden bg-warm py-20 md:py-28"
        >
            <Container>
                <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
                    <Reveal>
                        <Eyebrow>The PsyFi blog</Eyebrow>
                        <h2
                            id="blog-preview-heading"
                            className="mt-5 max-w-[520px] text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink [font-family:var(--font-heading)]"
                        >
                            Behaviour, decoded.{" "}
                            <span className="text-coral">One swipe at a time.</span>
                        </h2>
                        <p className="mt-6 max-w-[460px] text-[18px] leading-8 text-muted">
                            Story-style deep dives into the psychology behind products people
                            love. Swipe through one in a minute, or read the full breakdown.
                        </p>

                        <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center [&>a]:w-full sm:[&>a]:w-auto">
                            <Button href="/blog" variant="primary" arrow>
                                Read the blog
                            </Button>
                        </div>

                        <Link
                            href={`/blog/${latest.slug}`}
                            className="group mt-8 inline-flex max-w-[460px] items-center gap-3 rounded-2xl border border-line bg-card py-3 pl-3 pr-5 transition hover:-translate-y-0.5 hover:border-plum hover:shadow-[0_18px_36px_-22px_rgba(50,18,74,0.5)]"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={latest.cover}
                                alt=""
                                className="h-14 w-11 shrink-0 rounded-lg border border-line object-cover"
                            />
                            <span className="min-w-0">
                                <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-coral-ink">
                                    Latest · No. {latest.number} · {latest.readMinutes} min
                                </span>
                                <span className="mt-0.5 block truncate text-[16px] font-semibold text-ink [font-family:var(--font-heading)]">
                                    {latest.title}
                                </span>
                            </span>
                            <span className="ml-1 text-coral transition-transform duration-200 group-hover:translate-x-1">
                                →
                            </span>
                        </Link>
                    </Reveal>

                    {/* fanned deck of story covers */}
                    <motion.div
                        initial="rest"
                        whileInView="fan"
                        whileHover="spread"
                        viewport={{ once: true, amount: 0.45 }}
                        className="relative mx-auto aspect-[1/0.92] w-full max-w-[600px]"
                    >
                        <div
                            aria-hidden
                            className="pointer-events-none absolute inset-0"
                            style={{
                                background:
                                    "radial-gradient(50% 55% at 50% 50%, rgba(238,120,103,0.16), transparent 70%)",
                            }}
                        />
                        {shown.map((post, i) => (
                            <motion.div
                                key={post.slug}
                                custom={i}
                                variants={card}
                                whileHover={{ y: -14, scale: 1.05, zIndex: 10 }}
                                style={{ zIndex: i === Math.round(mid) ? 3 : 2 }}
                                className="absolute inset-0 m-auto h-fit w-[46%]"
                            >
                                <Link
                                    href={`/blog/${post.slug}`}
                                    aria-label={`${post.title}: read the story`}
                                    className="group relative block overflow-hidden rounded-2xl border border-line bg-card shadow-[0_30px_60px_-28px_rgba(26,11,42,0.6)]"
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={post.cover}
                                        alt={`${post.title}: cover slide`}
                                        className="aspect-[4/5] w-full object-cover"
                                    />
                                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-[#1a0b2a]/85 to-transparent px-3.5 pb-3 pt-10 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                        <span className="text-[14px] font-semibold leading-tight [font-family:var(--font-heading)]">
                                            {post.title}
                                        </span>
                                        <span className="text-coral">→</span>
                                    </span>
                                </Link>
                            </motion.div>
                        ))}

                        <span
                            aria-hidden
                            className="pointer-events-none absolute right-[2%] top-[2%] z-20 rotate-6 rounded-full bg-coral px-4 py-2 text-[13px] font-bold text-brand shadow-[0_10px_24px_-10px_rgba(238,120,103,0.8)]"
                        >
                            Swipe-able ↔
                        </span>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}