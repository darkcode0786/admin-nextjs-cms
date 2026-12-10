"use client";

import Link from "next/link";
import { LinkedText } from "@/components/ui/LinkedText";
import Breadcrumb from "@/components/ui/Breadcrumb";
import {
  HeroFullWidthBanner,
  HeroMobileBanner,
} from "@/components/ui/HeroFullWidthBanner";
import { Reveal } from "@/components/ui/Reveal";
import type { LocationPageData } from "@/data/locations";

export default function LocationHero({
  hero,
}: {
  hero: LocationPageData["hero"];
}) {
  const pills = (hero.pills || []).filter(Boolean);

  return (
    <section
        className="relative overflow-hidden flex flex-col justify-center pb-6 sm:pb-8 lg:pb-0"
      style={{ background: "var(--pink)" }}
    >
      <HeroFullWidthBanner src={hero.image} alt={hero.imageAlt} />
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 right-[8%] h-[280px] w-[280px] -translate-y-1/4 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,107,157,0.4) 0%, rgba(232,62,116,0.12) 50%, transparent 70%)",
        }}
      />

      <div className="page-container relative z-10 w-full pt-4 sm:pt-5 lg:pt-0">
        <div className="lg:max-w-[46rem] xl:max-w-[50rem] 2xl:max-w-[52rem] lg:mt-0">
          <Breadcrumb
            items={[
              hero.breadcrumbParent,
              { label: hero.breadcrumbLabel },
            ]}
          />

          <Reveal variant="slideLeft">
            <p className="text-[12px] font-bold tracking-[0.12em] text-rose uppercase sm:text-[13px]">
              {hero.eyebrow}
            </p>

            <h1 className="font-serif mt-2 text-[1.65rem] leading-[1.18] font-normal tracking-tight text-ink sm:text-[2.1rem] lg:text-[2.35rem] xl:text-[2.55rem]">
              {hero.title}
            </h1>

            <p className="mt-5 sm:mt-6 max-w-2xl text-[14px] leading-relaxed text-ink/85 sm:text-[15px]">
              <LinkedText text={hero.descriptionPrefix} />
              {hero.highlightLocation.trim() ? (
                <>
                  {hero.descriptionPrefix && !/\s$/.test(hero.descriptionPrefix) ? " " : null}
                  <strong className="font-semibold text-ink">
                    {hero.highlightLocation.trim()}
                  </strong>
                  {hero.descriptionSuffix && !/^\s/.test(hero.descriptionSuffix) ? " " : null}
                </>
              ) : null}
              <LinkedText text={hero.descriptionSuffix} />
            </p>
          </Reveal>

          {pills.length > 0 ? (
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-1.5 sm:gap-2">
              {pills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center rounded-full border border-rose/25 bg-white px-3.5 py-1 text-[12px] font-medium text-ink shadow-xs sm:text-[12.5px]"
                >
                  {pill}
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
            <a
              href="/book-appointment"
              className="inline-flex items-center justify-center rounded-full bg-rose px-6 py-2.5 text-[13.5px] font-bold text-white shadow-[0_8px_20px_rgba(232,62,116,0.28)] transition-all hover:bg-rose-dark active:scale-95 sm:px-7 sm:py-3 sm:text-[14px]"
            >
              Book In-Clinic Consultation
            </a>
            <Link
              href="/ivf-consultation-online"
              className="inline-flex items-center justify-center rounded-full bg-blue px-6 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_rgba(0,71,202,0.28)] ring-1 ring-blue/20 transition-all hover:bg-blue-mid hover:brightness-110 active:scale-95 sm:px-7 sm:py-3 sm:text-[14px]"
            >
              Schedule Online Consultation
            </Link>
          </div>
        </div>

        <HeroMobileBanner src={hero.image} alt={hero.imageAlt} />
      </div>
    </section>
  );
}

