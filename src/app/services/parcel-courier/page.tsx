import {
  ArrowRight,
  FileText,
  Gift,
  Heart,
  Package,
  ShieldCheck,
  Timer,
  Undo2,
} from "lucide-react";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { whatsappHref } from "@/config/site";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { faqs } from "@/lib/data/faqs";

export const metadata = buildMetadata({
  title: "Parcel & Express Courier — Bangladesh ⇄ Canada",
  description:
    "Send parcels and documents between Bangladesh and Canada. Courier service for personal packages, papers, gifts and time-sensitive shipments in both directions.",
  path: "/services/parcel-courier",
});

const parcelFaqs = faqs.filter(
  (f) => f.category === "Parcels" || f.category === "Packaging",
);

export default function ParcelCourier() {
  const wa = whatsappHref("Hi — I want to send a parcel.");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(parcelFaqs)) }}
      />

      {/* Hero — warmer, human, off-paper background */}
      <section className="bg-paper-warm pt-24 md:pt-32">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Services" }, { label: "Parcel & Express" }]} />
          <div className="grid items-center gap-12 pb-16 pt-10 lg:grid-cols-2 lg:pb-24">
            <div>
              <p className="kicker text-accent">Parcel and courier</p>
              <h1 className="font-display mt-4 text-balance text-4xl font-extrabold leading-[1.04] text-forest-900 sm:text-5xl lg:text-6xl">
                We ship parcels and documents.
              </h1>
              <p className="mt-6 max-w-lg text-pretty leading-relaxed text-slate-ink sm:text-lg">
                We send documents, gifts, clothes, electronics, books and personal parcels between Canada and Bangladesh. Bring it to our office or contact us for a price.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/get-a-quote?service=parcel" variant="primary">
                  Send a Parcel
                </ButtonLink>
                {wa && <ButtonLink href={wa} variant="outline" external>WhatsApp us</ButtonLink>}
              </div>
            </div>
            <Reveal className="speed-frame">
              <Image src="/images/boxes-globe.webp" alt="Balaka Express boxes ready to ship" width={1003} height={276} preload sizes="(min-width: 1024px) 45vw, 100vw" className="h-full w-full object-cover aspect-[16/10]" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* What people send — human grid */}
      <section className="container-site py-20 lg:py-28">
        <SectionHeading
          kicker="What we ship"
          title="We ship all of these."
        />
        <RevealGroup className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: FileText, title: "Documents", body: "Certificates, passports, contracts, academic papers and legal documents." },
            { icon: Gift, title: "Personal parcels", body: "Gifts, clothes, watches, cosmetics, bags and wedding items." },
            { icon: Package, title: "Smaller shipments", body: "Electronics, mobiles, books and commercial samples." },
            { icon: Timer, title: "Time-sensitive items", body: "Urgent documents and parcels with a fixed deadline." },
          ].map((c) => (
            <RevealItem key={c.title} className="bg-paper p-7">
              <c.icon className="size-6 text-accent" aria-hidden />
              <h3 className="mt-5 text-base font-semibold text-forest-900">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-ink">{c.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Packaging guidance — practical card layout */}
      <section className="border-y border-line bg-white">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              kicker="How to pack"
              title="How to pack your parcel."
              intro="Follow these six steps. If you are not sure how to pack an item, ask us before you bring it in."
            />
          </div>
          <ol className="space-y-px border border-line bg-line">
            {[
              ["Use a rigid box", "No worn-out cartons. Corrugated board, no holes, sized to the contents."],
              ["Cushion the inside", "Fill voids so nothing shifts. Fragile items get individual wrapping."],
              ["Seal every seam", "Strong packing tape on all edges — not string, not staples."],
              ["Label clearly", "Full sender and receiver names, addresses and phone numbers."],
              ["Remove old labels", "Previous barcodes and addresses cause misrouting — strip them off."],
              ["Keep documents flat", "Rigid envelopes or document mailers; never fold certificates."],
            ].map(([t, b], i) => (
              <li key={t} className="flex gap-5 bg-white p-6">
                <span className="font-mono text-xs tracking-widest text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-sm font-semibold text-forest-900">{t}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-ink">{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Speed & availability */}
      <section className="container-site grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <Reveal className="bg-forest-950 p-8 lg:p-12">
          <ShieldCheck className="size-8 text-accent" aria-hidden />
          <h2 className="font-display mt-6 text-3xl font-extrabold text-paper">
            How long it takes.
          </h2>
          <p className="mt-4 leading-relaxed text-paper/65">
            Delivery time depends on the next shipment date, the route and customs. We tell you the expected timing before you pay.
          </p>
          <p className="mt-4 leading-relaxed text-paper/65">
            Need it urgently?{" "}
            <a href="/urgent-shipping" className="font-semibold text-paper underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
              Tell us the deadline.
            </a>
          </p>
        </Reveal>
        <div>
          <SectionHeading
            kicker="Both directions"
            title="Toronto to Dhaka. Dhaka to Toronto."
            intro="We ship parcels both ways. Tell us which city it is going from and which city it is going to."
          />
          <ButtonLink href="/shipping-routes" variant="outline" className="mt-8">
            See the routes <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-line bg-paper-warm/60">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
          <div>
            <SectionHeading kicker="Parcel FAQs" title="Parcel questions." />
            <div className="mt-8 flex items-start gap-4 border border-line bg-paper p-5">
              <Heart className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
              <p className="text-sm leading-relaxed text-slate-ink">
                Sending a gift? Tell us what it is — some items have restrictions
                or need extra care. We will tell you before you pack.
              </p>
            </div>
          </div>
          <Accordion items={parcelFaqs} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-forest-950">
        <div className="container-site flex flex-wrap items-center justify-between gap-6 py-14">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-paper sm:text-3xl">
              Send your parcel with us.
            </h2>
            <p className="mt-2 text-paper/60">
              Tell us what it is and where it is going.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/get-a-quote?service=parcel" variant="accent">
              Send a Parcel <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/urgent-shipping" variant="ghost-light">
              <Undo2 className="size-4" aria-hidden /> It&apos;s urgent
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
