import Image from "next/image";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { contact, site } from "@/data/content";
import { Reveal } from "./ui/reveal";
import { SectionHeading } from "./ui/section-heading";

export function Contact() {
  const whatsappHref = `https://wa.me/${site.whatsappNumber}`;

  return (
    <section id="contato" className="relative overflow-hidden bg-dark py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow={contact.eyebrow}
            title={contact.title}
            description={contact.description}
            tone="dark"
          />

          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-medium text-dark transition-colors hover:bg-gold-light"
              >
                <MessageCircle size={18} />
                Falar no WhatsApp
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:border-paper/50"
              >
                <Mail size={18} />
                Enviar e-mail
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <dl className="mt-14 grid grid-cols-1 gap-6 border-t border-paper/10 pt-8 sm:grid-cols-3">
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-paper/45">
                  WhatsApp
                </dt>
                <dd className="mt-2 text-base text-paper">{site.phone}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-paper/45">
                  E-mail
                </dt>
                <dd className="mt-2 text-base text-paper break-all">{site.email}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-paper/45">
                  <MapPin size={13} /> Atendimento presencial
                </dt>
                <dd className="mt-2 text-base text-paper">{site.address}</dd>
                <dd className="mt-1 text-sm text-paper/60">
                  Atendimento online também disponível
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.1}>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[1.75rem]">
              <Image
                src={contact.image}
                alt={`Contato com ${site.name}`}
                fill
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
