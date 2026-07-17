import { Quote } from "lucide-react";
import { testimonials } from "@/data/content";
import { Reveal } from "./ui/reveal";
import { SectionHeading } from "./ui/section-heading";

export function Testimonials() {
  return (
    <section id="depoimentos" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={testimonials.eyebrow} title="O que dizem os pacientes" />
          <Reveal delay={0.1}>
            <span className="inline-flex rounded-full bg-paper-raised px-4 py-1.5 text-xs font-medium uppercase tracking-[0.15em] text-ink-soft">
              {testimonials.title}
            </span>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {testimonials.items.map((item, index) => (
            <Reveal key={item.quote} delay={0.12 + index * 0.08} className="h-full">
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-line bg-paper-raised p-8">
                <Quote className="text-gold" size={28} strokeWidth={1.5} />
                <blockquote className="mt-5 flex-1 font-display text-lg italic leading-relaxed text-ink">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-sm font-medium text-ink-soft">
                  {item.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
