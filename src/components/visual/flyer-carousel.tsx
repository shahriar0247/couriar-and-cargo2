"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, CalendarDays, MessageCircle } from "lucide-react";
import { flyers } from "@/lib/data/flyers";
import { whatsappHref } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";

const EASE = [0.16, 1, 0.3, 1] as const;

export function FlyerCarousel() {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const reduce = useReducedMotion();
  const flyer = flyers[index];
  const go = (step: number) => setState(([i]) => [(i + step + flyers.length) % flyers.length, step]);
  const wa = whatsappHref(`Hi Balaka Express, I saw your flyer "${flyer.label}". What is today's price?`);
  const shift = reduce ? 0 : 70;

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Balaka Express flyers"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Flyer */}
        <div className="relative isolate h-[27rem] overflow-hidden bg-forest-800 sm:h-[36rem]">
          <span className="absolute inset-y-0 -right-16 -z-10 w-1/2 -skew-x-[12deg] bg-forest-900" aria-hidden />
          <span className="absolute inset-y-0 right-[46%] -z-10 w-3 -skew-x-[12deg] bg-accent" aria-hidden />
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={flyer.image}
              custom={dir}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * shift, rotate: reduce ? 0 : d * 3 }),
                center: { opacity: 1, x: 0, rotate: 0 },
                exit: (d: number) => ({ opacity: 0, x: d * -shift, rotate: reduce ? 0 : d * -3 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: EASE }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
              className="absolute inset-6 cursor-grab touch-pan-y active:cursor-grabbing sm:inset-9"
            >
              <Image
                src={flyer.image}
                alt={`Balaka Express flyer: ${flyer.title}`}
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                draggable={false}
                className="select-none object-contain drop-shadow-[0_18px_24px_rgb(0_0_0/0.45)]"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* What the flyer says */}
        <div className="flex flex-col">
          <div aria-live="polite" className="lg:min-h-[23rem]">
            {flyer.date && (
              <p className="flex flex-wrap items-center gap-3 font-semibold text-forest-900">
                <span className="flex items-center gap-2"><CalendarDays className="size-5 text-accent" aria-hidden /> {flyer.date}</span>
                {flyer.ended && <span className="bg-line px-2.5 py-1 text-sm">Offer ended</span>}
              </p>
            )}
            {flyer.price && (
              <p className={`font-display mt-4 text-5xl font-extrabold sm:text-6xl ${flyer.ended ? "text-slate-ink" : "text-accent"}`}>{flyer.price}</p>
            )}
            <h3 className="font-display mt-4 text-balance text-3xl font-extrabold leading-tight text-forest-900">{flyer.title}</h3>
            <ul className="mt-5 space-y-3 text-lg leading-relaxed text-slate-ink">
              {flyer.points.map((p) => (
                <li key={p} className="flex gap-3"><span className="mt-2.5 size-2.5 shrink-0 -skew-x-[12deg] bg-accent" aria-hidden />{p}</li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-auto">
            <button type="button" onClick={() => go(-1)} aria-label="Previous flyer" className="grid size-12 place-items-center border-2 border-forest-900 text-forest-900 transition-colors hover:bg-forest-900 hover:text-white">
              <ArrowLeft className="size-5" aria-hidden />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next flyer" className="grid size-12 place-items-center border-2 border-forest-900 text-forest-900 transition-colors hover:bg-forest-900 hover:text-white">
              <ArrowRight className="size-5" aria-hidden />
            </button>
            {wa && <ButtonLink href={wa} variant="accent" external><MessageCircle className="size-4" aria-hidden /> Ask for today&apos;s price</ButtonLink>}
          </div>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="mt-8 flex gap-3 overflow-x-auto p-1 pb-3">
        {flyers.map((x, i) => (
          <button
            key={x.image}
            type="button"
            onClick={() => setState([i, i >= index ? 1 : -1])}
            aria-label={`Show flyer: ${x.label}`}
            aria-current={i === index ? "true" : undefined}
            className={`relative h-28 w-20 shrink-0 overflow-hidden bg-white transition sm:h-32 sm:w-24 ${i === index ? "ring-3 ring-accent" : "opacity-65 hover:opacity-100"}`}
          >
            <Image src={x.image} alt="" fill sizes="96px" className="object-cover object-top" />
          </button>
        ))}
      </div>
    </div>
  );
}
