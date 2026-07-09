import Image from "next/image";
import { approach } from "@/data/content";
import { Reveal } from "./ui/reveal";
import { SectionHeading } from "./ui/section-heading";

export function Approach() {
  return (
    <section id="abordagem" className="relative overflow-hidden bg-dark py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgba(250,248,244,0.06)_1px,transparent_1px)] [background-size:120px_100%]" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow={approach.eyebrow}
            title={approach.title}
            description={approach.description}
            tone="dark"
          />

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl border-l border-gold/50 pl-5 text-sm italic leading-relaxed text-paper/60">
              {approach.footnote}
            </p>
          </Reveal>

          <dl className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {approach.pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={0.28 + index * 0.08}>
                <div className="rounded-2xl border border-paper/10 p-5">
                  <dt className="font-display text-lg text-gold-light">
                    {pillar.title}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-paper/65">
                    {pillar.description}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.1} className="h-full">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[1.75rem]">
              <Image
                src={approach.image}
                alt="Ana Paula dos Santos representando a abordagem cognitivo-comportamental"
                fill
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
