"use client";

import Link from "next/link";
import siteData from "@/data/site.json";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export default function FertilityPreservation() {
  const data = siteData.fertilityPreservation;

  return (
    <section
      className="relative overflow-hidden py-6 sm:py-7 lg:py-8"
      style={{
        background:
          "linear-gradient(90deg, var(--navy) 0%, var(--navy-mid) 50%, var(--navy) 100%)",
      }}
    >
      <div className="page-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12 xl:gap-14">
          <Reveal variant="slideLeft">
            <div className="max-w-[540px]">
              <p className="text-[13px] font-semibold tracking-wide text-rose sm:text-[14px]">
                {data.eyebrow}
              </p>

              <h2 className="mt-3 font-display text-[2.1rem] leading-[1.12] font-bold tracking-tight text-white sm:text-[2.75rem] lg:text-[3.1rem]">
                {data.title} {data.titleAccent} {data.titleEnd}
              </h2>

              <p className="mt-4 text-[14.5px] leading-relaxed text-white/70 sm:text-[15.5px]">
                {data.subtitle}
              </p>
            </div>
          </Reveal>

          <Stagger
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4"
            stagger={0.08}
          >
            {data.cards.map((card) => (
              <StaggerItem key={card.id} variant="fadeUp" className="h-full">
                <Link
                  href={card.href}
                  className="group flex h-full flex-col justify-center rounded-2xl border border-white/20 bg-white/[0.06] px-6 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-rose/55 hover:bg-white/[0.1] hover:shadow-[0_12px_30px_rgba(0,10,40,0.35)]"
                >
                  <h3 className="text-[16px] font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-rose sm:text-[17px]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-snug text-white/65 transition-colors duration-300 group-hover:text-white/85 sm:text-[14px]">
                    {card.subtitle}
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

