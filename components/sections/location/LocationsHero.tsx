"use client";

import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { FaSearch } from "react-icons/fa";
import { Reveal } from "@/components/ui/Reveal";
import { AREA_DETAIL_HREF_MAP } from "@/data/locationAreaMap";
import siteData from "@/data/site.json";
import type { ManagedLocation } from "@/components/sections/location/LocationsShell";

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
  extraLocations?: ManagedLocation[];
};

function compact(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export default function LocationsHero({ query, onQueryChange, extraLocations = [] }: Props) {
  const { title, subtitle, searchPlaceholder, cities } = siteData.locationsPage;
  const q = query.trim();
  const needle = compact(q);
  const matches = needle
    ? [
        ...cities.flatMap((city) =>
          city.groups.flatMap((group) =>
            group.areas
              .filter((area) => compact(area).includes(needle))
              .map((area) => ({
                key: `${city.id}-${area}`,
                label: area.replace(/\s*\([^)]+\)$/, "").trim(),
                city: city.name,
                href: AREA_DETAIL_HREF_MAP[area] || city.clinicHref,
              })),
          ),
        ),
        ...extraLocations
          .filter((location) =>
            compact(`${location.title} ${location.city} ${location.region} ${location.slug}`).includes(needle),
          )
          .map((location) => ({
            key: location.slug,
            label: location.title,
            city: location.city || location.region,
            href: location.href,
          })),
      ].slice(0, 8)
    : [];

  return (
    <section
      className="relative overflow-hidden pt-6 pb-8 sm:pt-8 sm:pb-10 lg:pt-9 lg:pb-11"
      style={{
        background: "var(--pink)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[10%] h-[420px] w-[420px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,107,157,0.4) 0%, rgba(232,62,116,0.12) 50%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-[-5%] h-[300px] w-[300px] rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(232,62,116,0.1) 0%, transparent 68%)",
        }}
      />

      <div className="page-container relative">
        <Breadcrumb className="mb-5 sm:mb-6" items={[{ label: "Locations" }]} />

        <Reveal variant="slideLeft">
          <h1 className="font-serif max-w-3xl text-[2.25rem] leading-[1.15] font-normal tracking-tight text-ink sm:text-[3rem] lg:text-[3.4rem]">
            {title}
          </h1>
          <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-ink/75 sm:mt-3.5 sm:text-[15px]">
            {subtitle}
          </p>
        </Reveal>

        <div className="mt-5 sm:mt-6">
          <div className="w-full max-w-lg">
            <label className="relative block">
              <span className="sr-only">Search areas</span>
              <FaSearch className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink/40 sm:left-5" />
              <input
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full rounded-full border border-rose/25 bg-white py-3 pr-5 pl-11 text-[14px] text-ink shadow-[0_8px_24px_rgba(232,62,116,0.08)] outline-none placeholder:text-ink/40 focus:border-rose/50 focus:ring-2 focus:ring-rose/30 sm:py-3.5 sm:pr-6 sm:pl-12 sm:text-[14.5px]"
              />
            </label>
            {q ? (
              <div className="mt-3 overflow-hidden rounded-2xl border border-rose/20 bg-white shadow-[0_12px_32px_rgba(6,21,50,0.08)]">
                {matches.length === 0 ? (
                  <p className="px-4 py-4 text-sm text-ink/70">No location matched “{q}”.</p>
                ) : (
                  <ul>
                    {matches.map((match) => (
                      <li key={match.key} className="border-t border-rose/10 first:border-t-0">
                        <Link
                          href={match.href}
                          className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-pink"
                        >
                          <span className="text-sm font-semibold text-ink">{match.label}</span>
                          <span className="shrink-0 text-xs font-semibold text-rose">{match.city}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
