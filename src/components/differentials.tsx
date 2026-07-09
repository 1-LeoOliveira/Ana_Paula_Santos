import Image from "next/image";
import { Check } from "lucide-react";
import { differentials } from "@/data/content";
import { Reveal } from "./ui/reveal";
import { SectionHeading } from "./ui/section-heading";

export function Differentials() {
  return (
    <section className="bg-paper-raised py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <Reveal>
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[1.75rem] bg-paper">
              <Image
                src={differentials.image}
                alt="Ana Paula dos Santos, diferenciais do atendimento"
                fill
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7 lg:pt-4">
          <SectionHeading eyebrow={differentials.eyebrow} title={differentials.title} />
          <ul className="mt-9 space-y-4 max-w-xl">
            {differentials.items.map((item, index) => (
              <Reveal key={item} delay={0.1 + index * 0.06}>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                    <Check size={14} strokeWidth={2.5} />
                  </span>
                  <span className="text-base leading-relaxed text-ink-soft">
                    {item}
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
