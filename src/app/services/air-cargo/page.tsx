import {
  ArrowRight,
  CalendarClock,
  ClipboardList,
  PackageCheck,
  Scale,
  Timer,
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
  title: "Air Cargo — Bangladesh to Canada & Canada to Bangladesh",
  description:
    "Air freight between Bangladesh and Canada for time-sensitive personal and commercial shipments. Learn when air cargo is right, how to prepare and how to get a quote.",
  path: "/services/air-cargo",
});

const airFaqs = faqs.filter((f) => f.category === "Air Cargo" || f.category === "Urgent");

export default function AirCargo() {
  const wa = whatsappHref("Hi — I'd like an air cargo quote.");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(airFaqs)) }}
      />

      {/* Hero — aviation editorial: oversized type over flight-line diagram */}
      <section className="bg-forest-950 pt-24 md:pt-32">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Services" }, { label: "Air Cargo" }]} light />
          <div className="mt-10 grid items-end gap-10 pb-16 lg:grid-cols-[1.2fr_0.8fr] lg:pb-20">
            <div>
              <p className="kicker text-accent">Air cargo</p>
              <h1 className="font-display mt-4 text-balance text-4xl font-extrabold leading-[1.04] text-paper sm:text-5xl lg:text-6xl">
                We ship your cargo by air.
              </h1>
              <p className="mt-6 max-w-xl text-pretty leading-relaxed text-paper/65 sm:text-lg">
                We send personal goods, gifts, electronics and commercial cargo by air between Toronto and Dhaka. You pay per kilogram.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/get-a-quote?service=air" variant="accent">
                  Get an Air Cargo Quote
                </ButtonLink>
                {wa && (
                  <ButtonLink href={wa} variant="ghost-light" external>
                    WhatsApp us
                  </ButtonLink>
                )}
              </div>
            </div>
            <Reveal className="speed-frame">
              <Image src="/images/plane-toronto.webp" alt="Balaka Express cargo plane over Toronto" width={480} height={400} preload sizes="(min-width: 1024px) 45vw, 100vw" className="h-full w-full object-cover " />
            </Reveal>
          </div>
        </div>
      </section>

      {/* What it is / who it's for — asymmetric editorial */}
      <section className="container-site grid gap-14 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            kicker="The service"
            title="What we send by air."
            intro="Air is faster than sea and costs more per kilogram. Use it for parcels, gifts, electronics, samples and anything you need there soon."
          />
        </div>
        <RevealGroup className="space-y-px border border-line bg-line">
          {[
            {
              icon: Timer,
              title: "Urgent shipments",
              body: "Documents, samples and parcels that have a deadline.",
            },
            {
              icon: PackageCheck,
              title: "Personal and commercial",
              body: "We ship one box for a family or many boxes for a business.",
            },
            {
              icon: CalendarClock,
              title: "Shipment dates",
              body: "We send cargo on set shipment dates. Ask us for the next date and the cut-off for dropping off your box.",
            },
            {
              icon: Scale,
              title: "Weight vs. volume",
              body: "Airlines charge on actual or volumetric weight, whichever is greater. Bulky-but-light cargo can cost more than expected — we calculate this properly before quoting.",
            },
          ].map((r) => (
            <RevealItem key={r.title} className="flex gap-5 bg-paper p-7">
              <r.icon className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
              <div>
                <h3 className="text-base font-semibold text-forest-900">{r.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-ink">{r.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Air vs sea comparison — technical table */}
      <section className="border-y border-line bg-white">
        <div className="container-site py-20 lg:py-24">
          <SectionHeading
            kicker="Air or sea"
            title="Air cargo compared with sea cargo."
          />
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-forest-900">
                  <th className="kicker py-4 pr-6 text-slate-ink">Factor</th>
                  <th className="kicker py-4 pr-6 text-forest-900">Air cargo</th>
                  <th className="kicker py-4 text-slate-ink">Sea cargo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-sm">
                {[
                  ["Speed", "Days, typically", "Weeks, typically"],
                  ["Cost basis", "Higher — priced on chargeable weight", "Lower — economical for volume"],
                  ["Best for", "Urgent, compact, higher-value goods", "Large, heavy, less urgent loads"],
                  ["Shipment size", "Parcels to pallets", "Boxes to full containers"],
                  ["Scheduling", "Frequent departures, strict cut-offs", "Sailing schedules, port timelines"],
                ].map(([factor, air, sea]) => (
                  <tr key={factor}>
                    <td className="py-4 pr-6 font-medium text-forest-900">{factor}</td>
                    <td className="py-4 pr-6 text-forest-900">
                      <span className="mr-2 inline-block size-1.5 bg-accent align-middle" aria-hidden />
                      {air}
                    </td>
                    <td className="py-4 text-slate-ink">{sea}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-2xl text-sm text-slate-ink">
            Not sure which fits? Send us the details and we will tell you which one costs less.
          </p>
        </div>
      </section>

      {/* Preparation checklist */}
      <section className="container-site grid gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <SectionHeading
          kicker="Getting ready"
          title="How to prepare an air shipment."
        />
        <ol className="space-y-0 divide-y divide-line border-y border-line">
          {[
            "List what is in the box — contents, quantity, declared value.",
            "Weigh and measure each package; volumetric weight matters.",
            "Pack for handling: rigid boxes, sealed seams, no loose items.",
            "Label each piece clearly with sender and receiver details.",
            "Share your timeline — shipments have a cut-off date.",
          ].map((step, i) => (
            <li key={step} className="flex gap-5 py-5">
              <span className="font-mono text-xs tracking-widest text-accent">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-sm leading-relaxed text-forest-900">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Quote requirements */}
      <section className="bg-forest-900">
        <div className="container-site grid gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <SectionHeading
              kicker="For an accurate quote"
              title="What we'll ask you."
              light
            />
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/get-a-quote?service=air" variant="accent">
                Get an Air Cargo Quote <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
          </div>
          <ul className="grid content-start gap-3 sm:grid-cols-2">
            {[
              "Origin & destination cities",
              "What the goods are",
              "Approximate weight & dimensions",
              "Number of packages",
              "When it needs to arrive",
              "Commercial or personal",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 border border-white/10 bg-white/[0.03] p-4 text-sm text-paper/80">
                <ClipboardList className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQs */}
      <section className="container-site grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
        <SectionHeading kicker="Air cargo FAQs" title="Air cargo questions." />
        <Accordion items={airFaqs} />
      </section>

      {/* Final CTA */}
      <section className="border-t border-line bg-paper-warm/60">
        <div className="container-site flex flex-wrap items-center justify-between gap-6 py-14">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-forest-900 sm:text-3xl">
              Send it by air.
            </h2>
            <p className="mt-2 text-slate-ink">
              Send us the details and we will reply with a price.
            </p>
          </div>
          <ButtonLink href="/get-a-quote?service=air" variant="accent">
            Get an Air Cargo Quote <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
