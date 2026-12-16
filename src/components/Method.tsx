"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import { ActivityIcon, ChartIcon, NudgeIcon, TargetIcon } from "./Icons";
import { Reveal } from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

const STEPS: { n: string; tag: string; line: string; icon: ReactNode }[] = [
  {
    n: "01",
    tag: "Connect",
    line: "Your existing journey data.",
    icon: <ActivityIcon className="size-[22px]" />,
  },
  {
    n: "02",
    tag: "Measure",
    line: "Where each group stalls.",
    icon: <ChartIcon className="size-[22px]" />,
  },
  {
    n: "03",
    tag: "Test",
    line: "Changes built for each group.",
    icon: <TargetIcon className="size-[22px]" />,
  },
  {
    n: "04",
    tag: "Learn",
    line: "Sharper with every deployment.",
    icon: <NudgeIcon className="size-[22px]" />,
  },
];

export function Method() {
  return (
    <section id="method" className="bg-white py-16 md:py-24">
      <Container>
        <Reveal y={16}>
          <Eyebrow>Connect → Measure → Test → Learn</Eyebrow>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-5 max-w-[580px] text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.07] tracking-[-0.025em] text-ink [font-family:var(--font-heading)]">
            A behavioural layer that unlocks action, not just insight.
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-5 max-w-[560px] text-[18px] leading-[1.7] text-muted">
            PSYFI models why people act, how they feel, and when trust breaks,
            then designs for it.
          </p>
        </Reveal>

        {/* the loop */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          className="relative mt-14 overflow-hidden rounded-[28px] border border-line bg-[#faf8fc] px-6 pb-6 pt-9 md:px-8 md:pb-8 md:pt-10"
        >
          {/* soft corner glow */}
          <span
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-coral/10 blur-3xl"
          />

          <div className="relative">
            {/* track: horizontal on desktop, vertical on phones */}
            <div
              aria-hidden
              className="absolute bottom-6 left-[15px] top-4 w-[2px] rounded-full bg-[#e6dfee] md:hidden"
            />
            <div
              aria-hidden
              className="absolute left-[12.5%] right-[12.5%] top-4 hidden h-[2px] rounded-full bg-[#e6dfee] md:block"
            />
            <motion.div
              aria-hidden
              variants={{
                hidden: { scaleX: 0 },
                show: {
                  scaleX: 1,
                  transition: { duration: 1.6, ease, delay: 0.3 },
                },
              }}
              className="absolute left-[12.5%] right-[12.5%] top-4 hidden h-[2px] origin-left rounded-full bg-gradient-to-r from-plum to-coral md:block"
            />

            <ol className="relative grid gap-10 md:grid-cols-4 md:gap-x-0">
              {STEPS.map(({ n, tag, line, icon }, i) => (
                <motion.li
                  key={tag}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.7,
                        ease,
                        delay: 0.2 + i * 0.35,
                      },
                    },
                  }}
                  className="group relative pl-14 md:pl-0 md:text-center"
                >
                  {/* node */}
                  <span className="absolute left-0 top-0 flex size-8 items-center justify-center rounded-full border-2 border-plum bg-white font-mono text-[11px] font-bold text-plum shadow-[0_0_0_6px_#faf8fc] transition duration-300 group-hover:bg-plum group-hover:text-white md:left-1/2 md:-translate-x-1/2">
                    {n}
                  </span>

                  <div className="flex size-12 items-center justify-center rounded-xl bg-tint text-plum transition duration-300 group-hover:-translate-y-1 group-hover:bg-plum group-hover:text-white md:mx-auto md:mt-12">
                    {icon}
                  </div>
                  <h3 className="mt-5 text-[clamp(1.6rem,2.4vw,2rem)] font-bold leading-none tracking-[-0.02em] text-ink [font-family:var(--font-heading)]">
                    {tag}
                  </h3>
                  <p className="mt-2 text-[15.5px] leading-6 text-muted">
                    {line}
                  </p>
                </motion.li>
              ))}
            </ol>

            {/* return loop: Learn feeds the next Connect */}
            <motion.div
              aria-hidden
              variants={{
                hidden: { opacity: 0 },
                show: { opacity: 1, transition: { duration: 0.8, delay: 1.7 } },
              }}
              className="relative mx-[12.5%] mt-9 hidden h-10 md:block"
            >
              <span className="absolute inset-x-0 top-0 h-full rounded-b-[28px] border-x-2 border-b-2 border-dashed border-[#d9cde6]" />
              {/* arrow back into Connect */}
              <span className="absolute -left-[7px] top-0 -translate-y-[3px] text-plum">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="currentColor"
                >
                  <path d="M7 1l6 9H1z" />
                </svg>
              </span>
              <span className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d9cde6] bg-white px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-coral-ink">
                Every run feeds the next
              </span>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}