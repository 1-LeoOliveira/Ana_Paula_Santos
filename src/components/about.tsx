import Image from "next/image";
import { about } from "@/data/content";
import { Reveal } from "./ui/reveal";
import { SectionHeading } from "./ui/section-heading";

export function About() {
  return (
    <section id="sobre" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[1.75rem] bg-paper-raised">
              <Image
                src={about.image}
                alt="Ana Paula dos Santos em atendimento"
                fill
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:pt-4">
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />
          <div className="mt-8 space-y-5 max-w-xl">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={0.1 + index * 0.08}>
                <p className="text-base leading-relaxed text-ink-soft sm:text-lg">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
