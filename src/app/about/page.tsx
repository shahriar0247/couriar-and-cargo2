import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { site, whatsappHref } from "@/config/site";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ItemArt, type ItemArtName } from "@/components/visual/item-art";
import { OwnerCard } from "@/components/visual/owner-card";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Balaka Express is a courier and cargo company in Scarborough, Toronto and Dhaka. We ship parcels, documents, gifts and cargo between Canada and Bangladesh.",
  path: "/about",
});

const WHAT: { art: ItemArtName; t: string; b: string }[] = [
  { art: "documents", t: "We do courier", b: "Documents, gifts, electronics, clothes and personal parcels." },
  { art: "samples", t: "We do cargo", b: "Personal and commercial cargo by air and by sea." },
  { art: "travel", t: "We do tours and travels", b: "Trip planning and booking, with a free consultation." },
];

export default function About() {
  const wa = whatsappHref("Hi Balaka Express, I have a question.");
  return (
    <>
      <section className="bg-white pt-24 md:pt-32">
        <div className="container-site grid items-center gap-12 pb-20 lg:grid-cols-2 lg:pb-28">
          <div>
            <Breadcrumbs items={[{ label: "About Us" }]} />
            <h1 className="font-display mt-10 text-balance text-4xl font-extrabold leading-[1.02] text-forest-800 sm:text-5xl lg:text-6xl">
              We ship between Canada and Bangladesh.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-ink">
              {site.name} is a courier and cargo company. Our Canada office is at 60 Danforth Road in Scarborough. Our Bangladesh office is in Kuril, Dhaka. We take your parcel at one end and send it to the other.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/get-a-quote" variant="accent">Get a shipping price</ButtonLink>
              {wa && <ButtonLink href={wa} variant="outline" external>WhatsApp us</ButtonLink>}
            </div>
          </div>
          <Reveal>
            <Image src="/images/office-door.webp" alt="Balaka Express office at 60 Danforth Road" width={1100} height={1467} preload sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/5] w-full object-cover" />
          </Reveal>
        </div>
      </section>

      <OwnerCard />

      <section className="bg-paper">
        <div className="container-site py-20 lg:py-28">
          <h2 className="font-display text-4xl font-extrabold text-forest-900 sm:text-5xl">What we do.</h2>
          <RevealGroup className="mt-12 grid gap-4 md:grid-cols-3">
            {WHAT.map((w) => (
              <RevealItem key={w.t} className="group bg-white p-8">
                <ItemArt name={w.art} className="size-36" />
                <h3 className="font-display mt-5 text-2xl font-extrabold text-forest-900">{w.t}</h3>
                <p className="mt-2 text-lg leading-relaxed text-slate-ink">{w.b}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-site py-20 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display max-w-2xl text-balance text-4xl font-extrabold text-forest-900 sm:text-5xl">Our office at 60 Danforth Road.</h2>
            <ButtonLink href={site.mapsUrl} external>Get directions <ArrowRight className="size-4" aria-hidden /></ButtonLink>
          </div>
          <Reveal className="mt-12 grid gap-4 md:grid-cols-2">
            <Image src="/images/office-mural.webp" alt="Window mural reading We move your cargo globally" width={1500} height={1125} sizes="(min-width: 768px) 50vw, 100vw" className="w-full" />
            <Image src="/images/office-windows.webp" alt="Window signs reading Inbound and outbound shipping logistics, Canada and Bangladesh" width={1500} height={1125} sizes="(min-width: 768px) 50vw, 100vw" className="w-full" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
