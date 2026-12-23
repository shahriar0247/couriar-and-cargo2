import Image from "next/image";
import { Phone } from "lucide-react";
import { site } from "@/config/site";
import { Reveal } from "@/components/motion/reveal";

/** Owner portrait and direct number. Shows a name only once one is set in site.ts. */
export function OwnerCard() {
  const { owner } = site;
  return (
    <section className="overflow-hidden bg-forest-800 text-white">
      <div className="container-site grid items-center gap-10 py-20 md:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        <Reveal className="mx-auto w-full max-w-sm">
          <Image src={owner.photo} alt={owner.name ? `${owner.name}, owner of Balaka Express` : "Owner of Balaka Express"} width={497} height={497} sizes="(min-width: 768px) 24rem, 90vw" className="aspect-square w-full border-8 border-white object-cover" />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-balance text-4xl font-extrabold leading-[1.03] sm:text-5xl lg:text-6xl">
            {owner.name ? `Meet ${owner.name}, the owner.` : "Meet the owner."}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Balaka Express is a courier and cargo company with an office in Scarborough and an office in Dhaka. We send parcels, documents, gifts and cargo between the two countries. If you have a question about your shipment, call the owner directly.
          </p>
          <a href={`tel:${owner.dial}`} className="font-display mt-8 inline-flex items-center gap-4 bg-white px-6 py-4 text-2xl font-extrabold text-forest-900 transition-colors hover:bg-accent hover:text-white sm:text-3xl">
            <Phone className="size-6" aria-hidden /> {owner.phone}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
