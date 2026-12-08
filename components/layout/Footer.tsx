"use client";

import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaUser,
  FaIdBadge,
  FaClock,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";
import siteData from "@/data/site.json";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
  isNew?: boolean;
}) {
  const trimmedHref = href.trim();
  const isExternal =
    trimmedHref.startsWith("http") ||
    trimmedHref.startsWith("tel:") ||
    trimmedHref.startsWith("mailto:") ||
    trimmedHref.startsWith("#");

  if (isExternal) {
    return (
      <a
        href={trimmedHref}
        className="group flex items-start gap-1 text-[12.5px] leading-snug text-white/80 transition hover:text-[#f9a8c0]"
      >
        <span className="min-w-0 flex-1">{children}</span>
      </a>
    );
  }

  return (
    <Link
      href={trimmedHref}
      className="group flex items-start gap-1 text-[12.5px] leading-snug text-white/80 transition hover:text-[#f9a8c0]"
    >
      <span className="min-w-0 flex-1">{children}</span>
    </Link>
  );
}

function SectionTitle({
  icon: Icon,
  children,
}: {
  icon?: ComponentType<{ className?: string }>;
  children: ReactNode;
}) {
  return (
    <div className="mb-3 flex items-center gap-2">
      {Icon ? <Icon className="size-3.5 text-rose" /> : null}
      <h3 className="text-[11px] font-bold tracking-[0.14em] text-rose uppercase">
        {children}
      </h3>
    </div>
  );
}

function SubLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-2 text-[10px] font-semibold tracking-[0.12em] text-white/45 uppercase">
      {children}
    </p>
  );
}

const contactIconMap = {
  phone: FaPhoneAlt,
  mail: FaEnvelope,
  whatsapp: FaWhatsapp,
  user: FaUser,
  badge: FaIdBadge,
} as const;

const socialIconMap = {
  instagram: FaInstagram,
  youtube: FaYoutube,
  linkedin: FaLinkedin,
} as const;

export default function Footer() {
  const data = siteData.footer;

  return (
    <footer
      className="relative overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(90deg, var(--navy) 0%, var(--navy-mid) 50%, var(--navy) 100%)",
      }}
    >
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[42%] opacity-[0.22]">
        <Image
          src={data.image}
          alt=""
          fill
          sizes="40vw"
          className="object-cover object-[60%_center]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to left, transparent, rgba(6,21,50,0.4), var(--navy))",
          }}
        />
      </div>

      <div className="relative z-10 page-container pt-7 pb-7 sm:pt-8 lg:pt-9">
        <Stagger
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6"
          stagger={0.08}
        >
          <StaggerItem className="lg:col-span-3">
            <div>
              <p className="font-display text-[1.35rem] leading-none font-bold tracking-tight text-white sm:text-[1.5rem] lg:text-[1.55rem] xl:text-[1.85rem]">
                {data.brand.name}
              </p>
              <p className="mt-0.5 text-[12px] text-white/70">
                {data.brand.tagline}
              </p>
            </div>

            <p className="mt-4 text-[12.5px] leading-relaxed text-white/70">
              {data.brand.description}
            </p>

            <div className="mt-4 flex items-center gap-2.5">
              {data.social.map((item) => {
                const Icon =
                  socialIconMap[item.id as keyof typeof socialIconMap] ||
                  FaInstagram;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-label={item.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-9 items-center justify-center rounded-full border border-white/25 text-white/80 transition hover:border-[#f48fb1] hover:text-rose"
                  >
                    <Icon className="size-3.5" />
                  </a>
                );
              })}
            </div>

            <div className="mt-6">
              <SectionTitle icon={FaPhoneAlt}>
                {data.helplineTitle}
              </SectionTitle>
              <div className="space-y-3">
                {data.contactBox.map((item) => {
                  const Icon =
                    contactIconMap[item.icon as keyof typeof contactIconMap] ||
                    FaPhoneAlt;
                  const text = item.value
                    ? `${item.label}: ${item.value}`
                    : item.label;
                  const timeBreak = text.indexOf("8 AM");
                  const firstLine = timeBreak > 0 ? text.slice(0, timeBreak).replace(/[·\s]+$/, "") : text;
                  const secondLine = timeBreak > 0 ? text.slice(timeBreak) : "";
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      className="flex items-start gap-2.5 transition hover:opacity-90"
                    >
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-rose/15 text-rose">
                        <Icon className="size-3" />
                      </span>
                      <span className="min-w-0 text-[12px] leading-snug text-white/85">
                        <span className="block">{firstLine}</span>
                        {secondLine ? <span className="mt-1.5 block">{secondLine}</span> : null}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </StaggerItem>

          <StaggerItem className="border-white/10 lg:col-span-2 lg:border-l lg:pl-5">
            <SectionTitle>
              {data.noidaClinic.title}
            </SectionTitle>
            <SubLabel>{data.noidaClinic.subtitle}</SubLabel>
            <p className="text-[13px] font-semibold text-white">
              {data.noidaClinic.hub}
            </p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-white/65">
              {data.noidaClinic.address}
            </p>

            <div className="mt-6">
              <SectionTitle>
                {data.noidaTreatmentsTitle}
              </SectionTitle>
              <ul className="space-y-2">
                {data.noidaTreatments.map((item) => (
                  <li key={item.label}>
                    <FooterLink href={item.href}>{item.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>

          <StaggerItem className="border-white/10 lg:col-span-3 lg:border-l lg:pl-5">
            <SectionTitle>
              {data.delhiGhaziabad.title}
            </SectionTitle>
            <SubLabel>{data.delhiGhaziabad.subtitle}</SubLabel>
            <div className="space-y-4">
              {data.delhiGhaziabad.centers.map((center) => (
                <div key={center.name}>
                  <p className="text-[13px] font-semibold text-white">
                    {center.name}
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-white/65">
                    {center.address}
                  </p>
                  <div className="mt-1.5">
                    <FooterLink href={center.href}>{center.linkLabel}</FooterLink>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <SectionTitle>{data.directoryTitle}</SectionTitle>
              <ul className="space-y-2">
                {data.directory.map((item) => (
                  <li key={item.label}>
                    <FooterLink href={item.href}>{item.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2.5">
              <FaClock className="size-3.5 shrink-0 text-rose" />
              <p className="text-[11.5px] leading-snug text-white/80">
                {data.clinicHours}
              </p>
            </div>
          </StaggerItem>

          <StaggerItem className="border-white/10 lg:col-span-2 lg:border-l lg:pl-5">
            <SectionTitle>{data.guidesTitle}</SectionTitle>
            <SubLabel>{data.educationalHub.title}</SubLabel>
            <ul className="mb-5 space-y-2.5">
              {data.educationalHub.items.map((item) => (
                <li key={item.label}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
            <SubLabel>{data.highIntentGuides.title}</SubLabel>
            <ul className="space-y-2.5">
              {data.highIntentGuides.items.map((item) => (
                <li key={item.label}>
                  <FooterLink
                    href={item.href}
                    isNew={"isNew" in item ? Boolean(item.isNew) : false}
                  >
                    {item.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem className="border-white/10 lg:col-span-2 lg:border-l lg:pl-5">
            <SectionTitle>{data.trustTitle}</SectionTitle>
            <SubLabel>{data.trust.subtitle}</SubLabel>
            <ul className="space-y-2.5">
              {data.trust.items.map((item) => (
                <li key={item.label}>
                  <FooterLink
                    href={item.href}
                    isNew={"isNew" in item ? Boolean(item.isNew) : false}
                  >
                    {item.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </StaggerItem>
        </Stagger>

        <div className="relative mt-10 space-y-4 border-t border-white/15 pt-5">
          <p className="text-[13px] leading-relaxed text-white/90">
            Medically reviewed by Dr. Mona Dahiya.{" "}
            <Link href="/editorial-policy" className="font-semibold text-rose hover:text-white">
              How we review our content →
            </Link>
          </p>
          <p className="text-[11.5px] leading-relaxed text-white/60">
            {data.disclaimer.startsWith("Medical disclaimer:") ? (
              <>
                <strong className="font-bold text-white/95">
                  Medical disclaimer:
                </strong>
                {data.disclaimer.replace("Medical disclaimer:", "")}
              </>
            ) : (
              <span>{data.disclaimer}</span>
            )}
          </p>

          <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4 text-[12px] text-white/75">
              {data.bottomLinks.map((item, index) => (
                <span key={item.label} className="inline-flex items-center gap-4">
                  {index > 0 ? (
                    <span className="text-white/30" aria-hidden>
                      |
                    </span>
                  ) : null}
                  <Link href={item.href} className="transition hover:text-[#f9a8c0]">
                    {item.label}
                  </Link>
                </span>
              ))}
            </div>
            <p className="text-[12px] text-white/70">{data.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

