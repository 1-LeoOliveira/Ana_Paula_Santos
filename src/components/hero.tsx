"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { hero, site } from "@/data/content";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-paper pt-32 pb-20 sm:pt-40 lg:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,var(--color-line)_1px,transparent_1px)] [background-size:120px_100%] opacity-40" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="lg:col-span-7 lg:pt-8">
          <motion.span
            initial="hidden"
            animate="visible"
            custom={0}
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-ink-soft"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {hero.eyebrow} · {site.role}
          </motion.span>

          <motion.h1
            initial="hidden"
            animate="visible"
            custom={0.12}
            variants={fadeUp}
            className="mt-7 font-display text-4xl font-medium leading-[1.08] text-balance text-ink sm:text-5xl md:text-6xl"
          >
            {hero.title}
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={0.24}
            variants={fadeUp}
            className="mt-7 max-w-lg text-lg leading-relaxed text-ink-soft"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            custom={0.36}
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contato"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-gold-dark"
            >
              {hero.primaryCta}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href="#abordagem"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              {hero.secondaryCta}
              <ArrowDownRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>
          </motion.div>

          <motion.dl
            initial="hidden"
            animate="visible"
            custom={0.48}
            variants={fadeUp}
            className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-8"
          >
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-xl font-medium text-ink sm:text-2xl">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-xs leading-snug text-ink-soft">
                  {stat.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-[4/5] w-full max-w-md"
          >
            <div className="absolute -inset-3 -z-10 rounded-[2rem] border border-gold/40" />
            <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] bg-paper-raised">
              <Image
                src="/images/hero-studio.jpg"
                alt={`${site.name}, ${site.role}`}
                fill
                priority
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-6 -left-6 max-w-[13rem] rounded-2xl border border-line bg-paper/95 p-4 shadow-[0_20px_50px_-20px_rgba(19,18,16,0.25)] backdrop-blur"
            >
              <p className="font-display text-sm italic leading-snug text-ink">
                &ldquo;Escuta acolhedora, ética e método.&rdquo;
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
