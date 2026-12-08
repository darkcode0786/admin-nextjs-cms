import type { ReactNode } from "react";
import { FaStar } from "react-icons/fa";

export type HeroCounterItem = {
  /** Final number to count to */
  target: number;
  /** Label under the number — exact screenshot copy */
  label: string;
  /** Text before the number, e.g. ">", "US$", "₹" */
  prefix?: string;
  /** Text after the number, e.g. "+", "%+", "★" */
  suffix?: string;
  /** Decimal places (e.g. 1 for 4.9) */
  decimals?: number;
  /** Optional custom rendered suffix (e.g. star icon) */
  suffixNode?: ReactNode;
  /** Optional static display text (e.g. "24–48 hrs") instead of animated number */
  displayText?: string;
};

function formatCount(target: number, decimals = 0) {
  const fixed = decimals > 0 ? target.toFixed(decimals) : String(Math.round(target));
  const [whole, fraction] = fixed.split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return fraction ? `${grouped}.${fraction}` : grouped;
}

function CounterValue({ item }: { item: HeroCounterItem }) {
  const formatted = formatCount(item.target, item.decimals ?? 0);

  const isGoogleRating = /google/i.test(item.label);
  const cleanSuffix = isGoogleRating
    ? (item.suffix ?? "").replace(/★/g, "")
    : (item.suffix ?? "");

  return (
    <span className="font-sans text-[1.9rem] leading-none font-bold tracking-tight text-white tabular-nums sm:text-[2.2rem] lg:text-[2.5rem]">
      {item.displayText ?? (
        <>
          {item.prefix ?? ""}
          {formatted}
          {cleanSuffix}
          {item.suffixNode ??
            (isGoogleRating ? (
              <FaStar
                aria-hidden
                className="ml-1.5 inline-block size-[0.72em] align-[-0.04em] text-white"
              />
            ) : null)}
        </>
      )}
    </span>
  );
}

export default function HeroCounterBar({ items }: { items: HeroCounterItem[] }) {
  return (
    <div className="w-full">
      <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4 lg:gap-6">
        {items.map((item, idx) => (
          <div
            key={item.label}
            className={`flex min-w-0 flex-col items-center justify-center rounded-[24px] px-4 py-5 text-center text-white shadow-md sm:rounded-[28px] sm:px-6 sm:py-6 ${
              idx % 2 === 0 ? "bg-rose" : "bg-navy"
            }`}
          >
            <CounterValue item={item} />
            <p className="mt-2 text-[13px] leading-snug font-medium text-white/95 sm:text-[14.5px]">
              {item.label.replace(/(^|[\s/–-])([a-z])/g, (_, sep, ch) => sep + ch.toUpperCase())}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
