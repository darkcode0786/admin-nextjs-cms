"use client";

import Link from "next/link";

import Breadcrumb from "@/components/ui/Breadcrumb";
import {
  HeroFullWidthBanner,
  HeroMobileBanner,
} from "@/components/ui/HeroFullWidthBanner";
import HeroCounterBar from "@/components/ui/HeroCounterBar";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export default function IvfHero() {
  const badges = [
    "Have been practicing for more than 25 years",
    "Over 25000+ happy couples",
    "Success Rate of over 90% with IVF",
    "Online & At Clinic",
  ];

  return (
    <>
      <section
        className="relative overflow-hidden flex flex-col justify-center pb-6 sm:pb-8 lg:pb-0"
      style={{
        background: "var(--pink)",
      }}
    >
      <HeroFullWidthBanner
        src="/pageBanner/M0500440.jpg"
        alt="Dr. Mona Dahiya - IVF Treatment in Delhi, Noida & Ghaziabad"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 right-[8%] h-[280px] w-[280px] -translate-y-1/4 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,107,157,0.4) 0%, rgba(232,62,116,0.12) 50%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-[240px] w-[240px] -translate-x-1/4 translate-y-1/4 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(232,62,116,0.1) 0%, transparent 68%)",
        }}
      />

      <div className="page-container relative z-10 w-full pt-4 sm:pt-5 lg:pt-0">
        <div className="lg:max-w-[46rem] xl:max-w-[50rem] 2xl:max-w-[52rem] lg:mt-0">
          <Breadcrumb
            items={[
              { label: "Treatments", href: "/our-services" },
              { label: "IVF Treatment in Delhi NCR" },
            ]}
          />

          <Reveal variant="slideLeft">
            <p className="text-[12px] font-bold tracking-[0.12em] text-rose uppercase sm:text-[13px]">
              IVF Treatment Delhi NCR
            </p>

            <h1 className="font-serif mt-2.5 max-w-[48rem] text-[1.65rem] leading-[1.18] font-normal tracking-tight text-ink sm:text-[2.1rem] lg:text-[2.35rem] xl:text-[2.55rem]">
              Advanced In Vitro Fertilization (IVF) Treatment in Delhi, Noida
              &amp; Ghaziabad
            </h1>

            <p className="mt-5 sm:mt-6.5 max-w-2xl text-[13.5px] leading-relaxed text-ink/75 sm:text-[15px]">
              In Vitro Fertilisation is a form of Assisted Reproductive
              Technology. Eggs are collected from the female and fertilised by
              treated Sperm in a lab called Embryology Lab. Embryos are grown to
              Blastocyst stage and transferred in the uterus. Our IVF Success
              Rates are 90%+ with individualised protocols.
            </p>

            <p className="mt-3 text-[13px] font-medium text-ink/80 sm:text-[14px]">
              By Dr. Mona Dahiya
            </p>
          </Reveal>

          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
            <a
              href="/book-appointment"
              className="inline-flex items-center justify-center rounded-full bg-rose px-6 py-2.5 text-[13.5px] font-bold text-white shadow-[0_8px_20px_rgba(232,62,116,0.28)] transition-all hover:bg-rose-dark active:scale-95 sm:px-7 sm:py-3 sm:text-[14px]"
            >
              Book Appointment At Clinic
            </a>
            <a
              href="/ivf-consultation-online"
              className="inline-flex items-center justify-center rounded-full bg-blue px-6 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_rgba(0,71,202,0.28)] ring-1 ring-blue/20 transition-all hover:bg-blue-mid active:scale-95 sm:px-7 sm:py-3 sm:text-[14px]"
            >
              Book Online Consultation
            </a>
          </div>

          <Link
            href="/best-ivf-patient-reviews"
            className="mt-5 sm:mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink/90 transition-colors hover:text-rose sm:text-[14px]"
          >
            Read Dr Mona Dahiya&apos;s Reviews →
          </Link>

          <Stagger
            delay={0.05}
            className="mt-5 sm:mt-6.5 flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            {badges.map((badge) => (
              <StaggerItem key={badge}>
                <span className="inline-flex items-center rounded-full border border-rose/25 bg-white px-3 py-1 text-[11.5px] font-medium text-ink shadow-sm backdrop-blur-md sm:text-[12.5px]">
                  {badge}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <HeroMobileBanner src="/pageBanner/M0500440.jpg" alt="Dr. Mona Dahiya - IVF Treatment in Delhi, Noida & Ghaziabad" />
      </div>
    </section>
      <section className="relative overflow-hidden bg-white py-7 sm:py-9 border-y border-[#fde2ec]/70">
        <div className="page-container relative">
          <HeroCounterBar
          items={[
            { target: 25000, suffix: "+", label: "Couples helped" },
            { target: 25, suffix: "+", label: "Years of experience" },
            { target: 90, suffix: "%+", label: "Success Rate with IVF" },
            { target: 15000, suffix: "+", label: "IVF Cycles performed" },
          ]}
        />
        </div>
      </section>
    </>
  );
}
