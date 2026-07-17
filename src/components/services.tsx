import { audience, services } from "@/data/content";
import { cn } from "@/lib/utils";
import { Reveal } from "./ui/reveal";
import { SectionHeading } from "./ui/section-heading";

export function Services() {
  return (
    <section id="servicos" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={audience.eyebrow} title={audience.title} description={audience.description} />

            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap gap-3">
                {audience.groups.map((group) => (
                  <span
                    key={group}
                    className="rounded-full bg-paper-raised px-4 py-2 text-sm font-medium text-ink"
                  >
                    {group}
                  </span>
                ))}
                {audience.formats.map((format) => (
                  <span
                    key={format}
                    className="rounded-full border border-gold/40 px-4 py-2 text-sm font-medium text-gold-dark"
                  >
                    {format}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-dark">
                {services.eyebrow}
              </span>
            </Reveal>
            <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {services.items.map((service, index) => {
                const isLastOdd =
                  index === services.items.length - 1 &&
                  services.items.length % 2 === 1;
                return (
                  <Reveal
                    key={service.title}
                    delay={0.08 + index * 0.06}
                    className={cn("h-full", isLastOdd && "sm:col-span-2")}
                  >
                    <div className="h-full bg-paper p-7">
                      <span className="font-display text-2xl text-gold-dark">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-4 font-display text-lg font-medium text-ink">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        {service.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
