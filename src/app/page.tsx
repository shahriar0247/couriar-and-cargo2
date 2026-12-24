import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { site, telLink, whatsappHref } from "@/config/site";
import { RouteMap } from "@/components/visual/route-map";
import { ItemArt, type ItemArtName } from "@/components/visual/item-art";
import { QuickQuote } from "@/components/forms/quick-quote";
import { ContactForm } from "@/components/forms/contact-form";
import { FlyerCarousel } from "@/components/visual/flyer-carousel";
import { offers } from "@/lib/data/flyers";
import { HelpArt } from "@/components/visual/help-art";
import { OwnerCard } from "@/components/visual/owner-card";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { faqs } from "@/lib/data/faqs";

export const metadata = {
  ...buildMetadata({
    title: "Balaka Express: Shipping Between Bangladesh & Canada",
    description:
      "We ship parcels, documents, gifts, electronics and cargo between Toronto and Dhaka, by air and by sea. Call or WhatsApp Balaka Express at 416-474-1613.",
    path: "/",
  }),
  title: { absolute: "Balaka Express: Shipping Between Bangladesh & Canada" },
};

const homeFaqs = faqs.filter((f) =>
  [
    "Do you ship both ways between Bangladesh and Canada?",
    "How much does shipping cost?",
    "How long does shipping take?",
    "What can't I ship?",
    "Do you ship to other countries?",
  ].includes(f.question),
);

const MARQUEE = ["Parcels", "Documents", "Gifts", "Mobiles", "Laptops", "Watches", "Cosmetics", "Clothes", "Bags", "Books", "Commercial samples", "Air cargo", "Sea cargo"];

const ITEMS: { art: ItemArtName; title: string; body: string }[] = [
  { art: "documents", title: "We ship documents", body: "Passports, certificates, contracts, legal and school papers." },
  { art: "electronics", title: "We ship electronics", body: "Mobiles, laptops, tablets and other devices." },
  { art: "clothes", title: "We ship clothes and bags", body: "Everyday clothes, wedding clothes, bags and shoes." },
  { art: "watches", title: "We ship watches and cosmetics", body: "Watches, perfume, cosmetics and other small gifts." },
  { art: "books", title: "We ship books", body: "School books, novels, religious books and printed material." },
  { art: "samples", title: "We ship commercial samples", body: "Product samples and stock for your business." },
];

const HELP = [
  ["We tell you the price first", "Tell us the item and the weight. We give you the price per kg before you send."],
  ["We tell you air or sea", "Air is faster. Sea costs less for heavy cargo. We tell you which one to use."],
  ["We tell you how to pack", "We explain which box to use and how to protect fragile items."],
  ["We help with customs papers", "We help you list the contents, the value, the sender and the receiver."],
  ["We answer in Toronto and Dhaka", "You can call our office in Canada or our office in Bangladesh."],
  ["We help you book your trip", "We also do tours and travels, with a free consultation."],
];

const COUNTRIES = [
  ["india", "India"], ["pakistan", "Pakistan"], ["nepal", "Nepal"], ["sri-lanka", "Sri Lanka"], ["philippines", "Philippines"], ["vietnam", "Vietnam"],
  ["saudi-arabia", "Saudi Arabia"], ["uae", "UAE"], ["qatar", "Qatar"], ["ethiopia", "Ethiopia"], ["eritrea", "Eritrea"], ["uganda", "Uganda"],
];

const STEPS = [
  ["Contact us", "Call, WhatsApp or fill in the quote form."],
  ["Get your price", "We tell you the price and the next shipment date."],
  ["Bring your box", "Drop it off at 60 Danforth Road or our Dhaka office."],
  ["We ship it", "We send it and tell you when it is ready at the other end."],
];

const h2 = "font-display text-balance text-4xl font-extrabold leading-[1.03] sm:text-5xl lg:text-6xl";

function PhotoCard({ src, alt, title, body, href, className = "", position = "object-center" }: { src: string; alt: string; title: string; body: string; href: string; className?: string; position?: string }) {
  return (
    <Link href={href} className={`group flex h-full flex-col overflow-hidden bg-white ${className}`}>
      <span className="relative block min-h-56 flex-1 overflow-hidden">
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className={`object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105 ${position}`} />
      </span>
      <span className="flex items-end justify-between gap-4 p-6">
        <span>
          <span className="font-display block text-2xl font-extrabold text-forest-900">{title}</span>
          <span className="mt-1.5 block text-slate-ink">{body}</span>
        </span>
        <ArrowRight className="mb-1 size-6 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
      </span>
    </Link>
  );
}

export default function Home() {
  const tel = telLink();
  const wa = whatsappHref("Hi Balaka Express, I want to ship something.");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(homeFaqs)) }} />

      {/* HERO */}
      <section className="overflow-hidden bg-white pt-18 md:pt-20">
        <div className="container-site grid items-center gap-10 pb-12 pt-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6 lg:pb-16 lg:pt-20">
          <div className="relative z-10">
            <h1 className="font-display text-[2.6rem] font-extrabold leading-[0.98] text-forest-800 sm:text-6xl xl:text-[4.9rem]">
              Shipping Between Bangladesh &amp;&nbsp;Canada. <span className="text-accent">Made&nbsp;Simple.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-ink sm:text-xl">
              We ship parcels, documents, gifts, electronics and cargo from Toronto to Dhaka and from Dhaka to Toronto.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/get-a-quote" variant="accent">Get a shipping price</ButtonLink>
              {tel && (
                <a href={tel} className="inline-flex items-center gap-2 border-2 border-forest-800 px-6 py-3.5 text-sm font-semibold text-forest-800 transition-colors hover:bg-forest-800 hover:text-white">
                  <Phone className="size-4" aria-hidden /> Call {site.phone}
                </a>
              )}
            </div>
            <p lang="bn" className="mt-8 text-lg text-forest-800" style={{ fontFamily: "var(--font-bengali)" }}>
              কানাডা টু বাংলাদেশ, বাংলাদেশ টু কানাডা
            </p>
          </div>

          <div className="relative">
            <div className="speed-frame aspect-[5/4] lg:aspect-[1/1.02]">
              <Image src="/images/plane-toronto.webp" alt="Balaka Express cargo plane flying over Toronto" width={480} height={400} preload sizes="(min-width: 1024px) 45vw, 100vw" className="hero-photo h-full w-full object-cover object-[42%_50%]" />
            </div>
            <div className="absolute -bottom-5 left-0 bg-forest-800 px-6 py-4 text-white sm:left-4">
              <p className="font-display text-3xl font-extrabold leading-none">{site.rate} per kg</p>
              <p className="mt-1.5 text-sm text-white/85">General cargo, Toronto to Dhaka*</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-forest-950 text-paper" aria-label="Get a price">
        <div className="container-site py-8"><QuickQuote /></div>
      </section>

      <div className="marquee-wrap overflow-hidden bg-accent py-4 text-white" aria-hidden>
        <div className="marquee flex w-max">
          {[0, 1].map((n) => (
            <div key={n} className="flex shrink-0">
              {MARQUEE.map((m) => (
                <span key={m} className="font-display flex items-center text-xl font-extrabold">
                  <span className="px-6">{m}</span><span className="h-4 w-1 -skew-x-[22deg] bg-white/50" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* WHAT WE SHIP */}
      <section id="services" className="scroll-mt-20 bg-paper">
        <div className="container-site py-20 lg:py-28">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className={`${h2} max-w-3xl text-forest-900`}>This is what we ship.</h2>
            <p className="max-w-sm text-lg text-slate-ink">If your item is not here, call us. We will tell you if we can send it.</p>
          </Reveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <PhotoCard src="/images/boxes-globe.webp" alt="Balaka Express boxes stacked beside a globe" title="We ship parcels" body="One box or many boxes, to family, friends or customers." href="/services/parcel-courier" position="object-right" className="lg:min-h-[26rem]" />
            </Reveal>
            <Reveal className="lg:col-span-5" delay={0.08}>
              <PhotoCard src="/images/gifts.webp" alt="Gift boxes tied with ribbon" title="We ship gifts" body="Eid, wedding and birthday gifts, sent to their door or ready for pickup." href="/services/parcel-courier" position="object-right" className="lg:min-h-[26rem]" />
            </Reveal>
          </div>

          <RevealGroup className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ITEMS.map((it) => (
              <RevealItem key={it.title} className="h-full">
                <Link href="/get-a-quote?service=parcel" className="group flex h-full items-center gap-5 bg-white p-5 pr-6 transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgb(6_43_19/0.5)]">
                  <ItemArt name={it.art} className="size-28 shrink-0 sm:size-32" />
                  <span>
                    <span className="font-display block text-xl font-extrabold leading-tight text-forest-900">{it.title}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-slate-ink">{it.body}</span>
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>

          <div className="mt-4 grid gap-4 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <PhotoCard src="/images/truck.webp" alt="Balaka Express delivery truck" title="We ship air cargo" body="Personal and business cargo, charged per kilogram." href="/services/air-cargo" className="lg:min-h-[26rem]" />
            </Reveal>
            <Reveal className="lg:col-span-7" delay={0.08}>
              <PhotoCard src="/images/ship.webp" alt="Container ship loaded with cargo" title="We ship sea cargo" body="Furniture, household goods and heavy commercial cargo." href="/services/sea-cargo" className="lg:min-h-[26rem]" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ROUTE + OFFICES */}
      <section className="overflow-hidden bg-forest-800 text-white">
        <div className="container-site py-20 lg:py-28">
          <Reveal><h2 className={`${h2} mx-auto max-w-4xl text-center`}>We ship from Canada to Bangladesh and from Bangladesh to Canada.</h2></Reveal>
          <RouteMap className="mx-auto mt-10 w-full max-w-5xl" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              { t: "Canada office", a: site.offices.canada, p: site.phone, h: tel ?? "" },
              { t: "Bangladesh office", a: site.offices.bangladesh, p: site.phoneBangladesh, h: `tel:${site.dialBangladesh}` },
            ].map((o) => (
              <Reveal key={o.t} className="bg-forest-950 p-7 sm:p-8">
                <h3 className="font-display text-2xl font-extrabold">{o.t}</h3>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-white/80">{o.a}</p>
                <a href={o.h} className="mt-5 inline-flex items-center gap-2.5 text-xl font-bold hover:underline"><Phone className="size-5" aria-hidden /> {o.p}</a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE HELP */}
      <section className="bg-white">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-28">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <h2 className={`${h2} text-forest-900`}>We help you with every step.</h2>
              <HelpArt className="mt-8 w-full" />
            </Reveal>
          </div>
          <RevealGroup className="divide-y-2 divide-line border-y-2 border-line">
            {HELP.map(([t, b]) => (
              <RevealItem key={t} className="flex gap-5 py-6">
                <span className="mt-0.5 grid size-9 shrink-0 -skew-x-[12deg] place-items-center bg-accent text-white"><Check className="size-5 skew-x-[12deg]" strokeWidth={3} aria-hidden /></span>
                <span>
                  <h3 className="font-display text-2xl font-extrabold text-forest-900">{t}</h3>
                  <p className="mt-1.5 text-lg leading-relaxed text-slate-ink">{b}</p>
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* PRICE */}
      <section className="relative isolate overflow-hidden bg-forest-950 text-white">
        <Image src="/images/road-to-toronto.webp" alt="Painting of a traveller on the road from a Bangladeshi village to Toronto" fill sizes="100vw" className="-z-10 object-cover object-[70%_60%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-950 via-forest-950/85 to-forest-950/10" aria-hidden />
        <div className="container-site py-24 lg:py-36">
          <Reveal className="max-w-xl">
            <h2 className={h2}>Toronto to Dhaka: {site.rate} per kg.</h2>
            <p className="mt-6 text-lg leading-relaxed text-white/85">*Our last posted rate for general cargo. Call or WhatsApp us for today&apos;s rate and the next shipment date.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {wa && <ButtonLink href={wa} variant="accent" external><MessageCircle className="size-4" aria-hidden /> Ask for today&apos;s rate</ButtonLink>}
              {tel && <ButtonLink href={tel} variant="ghost-light"><Phone className="size-4" aria-hidden /> {site.phone}</ButtonLink>}
            </div>
          </Reveal>
        </div>
      </section>

      {/* OFFERS + FLYERS */}
      <section id="offers" className="scroll-mt-20 overflow-hidden bg-white">
        <div className="container-site py-20 lg:py-28">
          <Reveal><h2 className={`${h2} max-w-3xl text-forest-900`}>Our offers and flyers.</h2></Reveal>
          <RevealGroup className="mt-10 grid border-l-2 border-t-2 border-line sm:grid-cols-2 lg:grid-cols-4">
            {offers.map((o) => (
              <RevealItem key={o.title} className="border-b-2 border-r-2 border-line p-6">
                <p className="font-display text-3xl font-extrabold text-accent">{o.value}</p>
                <h3 className="mt-3 text-lg font-bold text-forest-900">{o.title}</h3>
                <p className="mt-1.5 leading-relaxed text-slate-ink">{o.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="mt-4 text-slate-ink">These are our last posted offers. Call us to confirm the price before you ship.</p>
          <Reveal className="mt-14"><FlyerCarousel /></Reveal>
        </div>
      </section>

      {/* STEPS */}
      <section className="bg-paper">
        <div className="container-site py-20 lg:py-28">
          <Reveal><h2 className={`${h2} text-forest-900`}>How to ship with us.</h2></Reveal>
          <RevealGroup className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([t, b], i) => (
              <RevealItem key={t}>
                <span className="font-display block text-7xl font-extrabold leading-none text-accent">{i + 1}</span>
                <h3 className="font-display mt-5 border-t-4 border-forest-800 pt-4 text-2xl font-extrabold text-forest-900">{t}</h3>
                <p className="mt-2 leading-relaxed text-slate-ink">{b}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* OUR OFFICE */}
      <section className="bg-white">
        <div className="container-site grid items-center gap-12 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-28">
          <Reveal className="relative pb-16 pr-10 sm:pr-24">
            <Image src="/images/office-windows.webp" alt="Balaka Express office windows on Danforth Road" width={1500} height={1125} sizes="(min-width: 1024px) 55vw, 100vw" className="w-full" />
            <Image src="/images/office-door.webp" alt="Balaka Express office door with the sign No box is too heavy for love" width={1100} height={1467} sizes="(min-width: 1024px) 22vw, 45vw" className="absolute bottom-0 right-0 w-[42%] border-8 border-white" />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className={`${h2} text-forest-900`}>Bring your box to our office.</h2>
            <p className="mt-6 flex items-start gap-3 text-lg text-slate-ink"><MapPin className="mt-1 size-5 shrink-0 text-accent" aria-hidden /><span className="whitespace-pre-line">{site.offices.canada}</span></p>
            <p className="mt-4 text-lg leading-relaxed text-slate-ink">We weigh it, give you the price and book it on the next shipment. Call before you come.</p>
            <ButtonLink href={site.mapsUrl} external className="mt-8">Get directions <ArrowRight className="size-4" aria-hidden /></ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* OWNER */}
      <OwnerCard />

      {/* OTHER COUNTRIES */}
      <section className="bg-paper">
        <div className="container-site py-20 lg:py-28">
          <Reveal>
            <h2 className={`${h2} max-w-4xl text-forest-900`}>We also ship from Toronto to these countries.</h2>
            <p className="mt-5 max-w-2xl text-lg text-slate-ink">Airport-to-airport or terminal pickup for these countries.</p>
          </Reveal>
          <RevealGroup className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {COUNTRIES.map(([f, n]) => (
              <RevealItem key={f} className="flex items-center gap-3 bg-white p-3.5">
                <Image src={`/images/flags/${f}.webp`} alt="" width={48} height={29} className="h-7 w-11 shrink-0 object-cover outline outline-forest-950/10" />
                <span className="text-sm font-bold text-forest-900">{n}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
          <Reveal>
            <h2 className={`${h2} text-forest-900`}>Common questions.</h2>
            <ButtonLink href="/faq" variant="outline" className="mt-8">All questions <ArrowRight className="size-4" aria-hidden /></ButtonLink>
          </Reveal>
          <Accordion items={homeFaqs} />
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-20 bg-forest-950 text-white">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
          <Reveal>
            <h2 className={h2}>Contact us for shipping.</h2>
            <p className="mt-5 max-w-md text-lg text-white/80">Tell us what you want to send and where. We will give you a price.</p>
            <ul className="mt-10 divide-y divide-white/15 border-y border-white/15">
              {[
                { icon: Phone, l: "Toronto office", v: site.phone, h: tel ?? "" },
                { icon: MessageCircle, l: "WhatsApp", v: site.phone, h: wa ?? "" },
                { icon: Phone, l: "Dhaka office", v: site.phoneBangladesh, h: `tel:${site.dialBangladesh}` },
                { icon: Mail, l: "Email", v: site.email, h: `mailto:${site.email}` },
              ].map((c) => (
                <li key={c.l}>
                  <a href={c.h} className="group flex items-center gap-5 py-5">
                    <c.icon className="size-6 shrink-0 text-accent" aria-hidden />
                    <span><span className="block text-sm text-white/70">{c.l}</span><span className="font-display block text-2xl font-extrabold group-hover:underline sm:text-3xl">{c.v}</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="text-forest-900"><ContactForm /></Reveal>
        </div>
      </section>
    </>
  );
}
