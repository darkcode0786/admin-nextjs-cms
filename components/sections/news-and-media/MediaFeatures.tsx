"use client";

import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

type BannerTone = "rose" | "blue" | "navy";

interface MediaArticle {
  publisher: string;
  headline: string;
  href: string;
  tone: BannerTone;
}

const PUBLISHER_LOGOS: Record<string, string> = {
  "Mid-Day": "/news-media-images/mid-day.png",
  "Asianet News": "/news-media-images/asianet-news.png",
  "IPS News": "/news-media-images/ips-news.png",
  "APN News": "/news-media-images/apn-news.png",
  "DNA India": "/news-media-images/dna-news.png",
  "Zee News": "/news-media-images/z-news.png",
  ThePrint: "/news-media-images/thePrint.png",
  "Republic World": "/news-media-images/republic-world.png",
  "My Nation": "/news-media-images/my-nation.png",
  "News Nation": "/news-media-images/news-nation.png",
  "Free Press Journal": "/news-media-images/free-press-journal.png",
  "Zee Business": "/news-media-images/zee-business.png",
  "The Tribune": "/news-media-images/the-tribune.png",
  "Indian Television": "/news-media-images/indian-television.png",
  "PTI News": "/news-media-images/pti-news.png",
  "Bhaskar Live": "/news-media-images/bhaskar-live.png",
  "Daily Excelsior": "/news-media-images/daily-excelsior.png",
  "The Pioneer": "/news-media-images/the-pioneer.png",
  "The Assam Tribune": "/news-media-images/the-assam-tribune.png",
  "The Sentinel": "/news-media-images/the-sentinel.png",
  "Deccan Chronicle": "/news-media-images/deccan-chronicle.png",
  "India Shorts": "/news-media-images/india-shorts.png",
  "CEO Insights India": "/news-media-images/ceo-insights-india.png",
  "Feminism in India": "/news-media-images/feminism-in-india.png",
  "Business News This Week": "/news-media-images/business-news-this-week.png",
  NewsX: "/news-media-images/newsX.png",
  "The Daily Guardian": "/news-media-images/the-daily-guardian.png",
  "The Second Angle": "/news-media-images/the-second-angle.png",
  "The Sunday Guardian": "/news-media-images/the-sunday-guardian.png",
  "Business Connect India": "/news-media-images/business-connect-india.png",
  "India Pharma Outlook": "/news-media-images/india-pharma-outlook.png",
  eMedicoDiary: "/news-media-images/emedicodiary.png",
};

const WORDMARK_ONLY_PUBLISHERS = new Set(["Zee News", "eMedicoDiary"]);

function PublisherLogo({ publisher }: { publisher: string }) {
  const logoSrc = PUBLISHER_LOGOS[publisher];
  const isWordmarkOnly = WORDMARK_ONLY_PUBLISHERS.has(publisher);

  return (
    <div className="flex min-h-[64px] items-center justify-center gap-3 px-4 pt-5 pb-2 text-center">
      {logoSrc ? (
        <Image
          src={logoSrc}
          alt={publisher}
          width={isWordmarkOnly ? 160 : 52}
          height={52}
          className={
            isWordmarkOnly
              ? "h-12 w-auto max-w-[165px] object-contain"
              : "h-12 w-auto max-w-[68px] shrink-0 object-contain"
          }
        />
      ) : null}
      {!isWordmarkOnly ? (
        <span className="font-sans text-[14px] font-bold tracking-tight text-ink sm:text-[15px]">
          {publisher}
        </span>
      ) : null}
    </div>
  );
}

const mediaArticles: MediaArticle[] = [
  {
    publisher: "Mid-Day",
    headline: "Dr. Mona Dahiya: Meet the Top IVF Doctor in Noida",
    href: "https://www.mid-day.com/buzz/article/dr-mona-dahiya-meet-the-top-ivf-doctor-in-noida-3668",
    tone: "rose",
  },
  {
    publisher: "Asianet News",
    headline: "Dr. Mona Dahiya | Redefining IVF Success in Ghaziabad",
    href: "https://newsable.asianetnews.com/pr-spot/dr-mona-dahiya-redefining-ivf-success-in-ghaziabad-spuqab",
    tone: "rose",
  },
  {
    publisher: "IPS News",
    headline: "Embrace Parenthood with the Best IVF Centre in Noida",
    href: "https://ipsnews.net/business/2025/01/13/embrace-parenthood-with-the-best-ivf-centre-in-noida/",
    tone: "blue",
  },
  {
    publisher: "APN News",
    headline: "Little Angel IVF is the Leading IVF Centre in Ghaziabad",
    href: "https://authenticpress.news/little-angel-ivf-is-the-leading-ivf-centre-in-ghaziabad/",
    tone: "rose",
  },
  {
    publisher: "DNA India",
    headline: "Dr. Mona Dahiya is the Top IVF Doctor in Noida",
    href: "https://www.dnaindia.com/india/report-dr-mona-dahiya-is-the-top-ivf-doctor-in-noida-3130514",
    tone: "rose",
  },
  {
    publisher: "Zee News",
    headline: "Discovering Hope with the Best IVF Doctor in Delhi",
    href: "https://zeenews.india.com/india/discovering-hope-with-the-best-ivf-doctor-in-delhi-2857210.html",
    tone: "blue",
  },
  {
    publisher: "ThePrint",
    headline: "Dr. Mona Dahiya is the Best IVF Doctor in Ghaziabad",
    href: "https://theprint.in/brandstand/adon/dr-mona-dahiya-is-the-best-ivf-doctor-in-ghaziabad/2492265/",
    tone: "navy",
  },
  {
    publisher: "DNA India",
    headline: "Dr. Mona Dahiya is the Best IVF Doctor in Ghaziabad",
    href: "https://www.dnaindia.com/india/report-dr-mona-dahiya-is-the-best-ivf-doctor-in-ghaziabad-3134312",
    tone: "rose",
  },
  {
    publisher: "Republic World",
    headline: "Dr. Mona Dahiya: The Best IVF Doctor in Delhi",
    href: "https://www.republicworld.com/initiatives/dr-mona-dahiya-the-best-ivf-doctor-in-delhi",
    tone: "rose",
  },
  {
    publisher: "APN News",
    headline: "Dr. Mona Dahiya: Redefining IVF & Fertility Care in Ghaziabad",
    href: "https://authenticpress.news/dr-mona-dahiya-redefining-ivf-fertility-care-in-ghaziabad/",
    tone: "rose",
  },
  {
    publisher: "My Nation",
    headline: "Dr. Mona Dahiya: Ghaziabad's Best IVF Doctor",
    href: "https://www.mynation.com/india-news/dr-mona-dahiya-ghaziabad-s-best-ivf-doctor-ssnhqx",
    tone: "blue",
  },
  {
    publisher: "DNA India",
    headline:
      "Dr. Mona Dahiya: Redefining Excellence as the Best IVF Doctor in Delhi",
    href: "https://www.dnaindia.com/lifestyle/report-dr-mona-dahiya-redefining-excellence-as-the-best-ivf-doctor-in-delhi-3138104",
    tone: "rose",
  },
  {
    publisher: "News Nation",
    headline:
      "Dr. Mona Dahiya: Revolutionizing Hope as Noida's Best IVF Specialist",
    href: "https://english.newsnationtv.com/brand-stories/brand-stories-english/dr-mona-dahiya-revolutionizing-hope-as-noida-best-ivf-specialist-8865584",
    tone: "rose",
  },
  {
    publisher: "Free Press Journal",
    headline: "Dr. Mona Dahiya – Best IVF Doctor in Delhi",
    href: "https://www.freepressjournal.in/latest-news/dr-mona-dahiya-best-ivf-doctor-in-delhi",
    tone: "blue",
  },
  {
    publisher: "Zee Business",
    headline: "Dr. Mona Dahiya – The Best IVF Doctor in Delhi",
    href: "https://www.zeebiz.com/brand-desk/report-dr-mona-dahiya-the-best-ivf-doctor-in-delhi-353920",
    tone: "rose",
  },
  {
    publisher: "ThePrint",
    headline: "Dr. Mona Dahiya – The Best Fertility Doctor in Delhi",
    href: "https://theprint.in/brandit/dr-mona-dahiya-the-best-fertility-doctor-in-delhi/2589011/",
    tone: "navy",
  },
  {
    publisher: "The Tribune",
    headline: "Dr. Mona Dahiya – The Best IVF Doctor in Delhi",
    href: "https://www.tribuneindia.com/partner-exclusives/dr-mona-dahiya-the-best-ivf-doctor-in-delhi/",
    tone: "navy",
  },
  {
    publisher: "Indian Television",
    headline: "Dr. Mona Dahiya: The Best IVF Doctor in Delhi",
    href: "https://www.indiantelevision.com/mam/pr-communication/dr-mona-dahiya-the-best-ivf-doctor-in-delhi-250430",
    tone: "rose",
  },
  {
    publisher: "DNA India",
    headline: "The Best IVF Doctor in Delhi for Fertility & Reproductive Care",
    href: "https://www.dnaindia.com/people/report-the-best-ivf-doctor-in-delhi-for-fertility-reproductive-care-3157469",
    tone: "rose",
  },
  {
    publisher: "DNA India",
    headline:
      "The Best IVF Centre in Noida & Ghaziabad for Fertility Treatment",
    href: "https://www.dnaindia.com/insights/report-the-best-ivf-centre-in-noida-and-ghaziabad-for-fertility-treatment-3160459",
    tone: "rose",
  },
  {
    publisher: "PTI News",
    headline: "Best IVF Treatment Doctor in Delhi",
    href: "https://www.ptinews.com/press-release/best-ivf-treatment-doctor-in-delhi/2677082",
    tone: "blue",
  },
  {
    publisher: "APN News",
    headline: "Best Fertility Treatment Centre in Noida & Delhi NCR",
    href: "https://www.apnnews.com/best-fertility-treatment-centre-in-noida-delhi-ncr/",
    tone: "rose",
  },
  {
    publisher: "Bhaskar Live",
    headline:
      "Little Angel IVF: Noida's Premier Destination for Infertility Treatment",
    href: "https://bhaskarlive.in/little-angel-ivf-noidas-premier-destination-for-infertility-treatment/",
    tone: "rose",
  },
  {
    publisher: "Daily Excelsior",
    headline: "Top 5 Fertility Clinics in India",
    href: "https://www.dailyexcelsior.com/top-5-fertility-clinics-in-india/",
    tone: "blue",
  },
  {
    publisher: "Free Press Journal",
    headline: "List of Top 5 IVF Doctors in Delhi",
    href: "https://www.freepressjournal.in/latest-news/list-of-top-5-ivf-doctors-in-delhi",
    tone: "blue",
  },
  {
    publisher: "The Pioneer",
    headline:
      "Pioneering the Future of Parenthood as the Best IVF Doctor in Delhi",
    href: "https://dailypioneer.com/news/pioneering-the-future-of-parenthood-as-the-best-ivf-doctor-in-delhi",
    tone: "blue",
  },
  {
    publisher: "The Assam Tribune",
    headline: "Pioneering IVF Treatment in Ghaziabad",
    href: "https://assamtribune.com/article/pioneering-ivf-treatment-in-ghaziabad-1608670",
    tone: "rose",
  },
  {
    publisher: "The Sentinel",
    headline: "Dr. Mona Dahiya is Delhi's Best IVF Doctor for Fertility Care",
    href: "https://www.sentinelassam.com/more-news/health/dr-mona-dahiya-is-delhis-best-ivf-doctor-for-fertility-care",
    tone: "blue",
  },
  {
    publisher: "Deccan Chronicle",
    headline: "Dr. Mona Dahiya is the Best IVF Doctor in Noida",
    href: "https://www.deccanchronicle.com/lifestyle/health-and-well-being/dr-mona-dahiya-is-the-best-ivf-doctor-in-noida-1942595",
    tone: "rose",
  },
  {
    publisher: "DNA India",
    headline:
      "Little Angel IVF Provides Best IVF Treatment in Noida with 90% Success Rates",
    href: "https://www.dnaindia.com/insights/report-little-angel-ivf-provides-best-ivf-treatment-in-noida-with-90-success-rates-3209548",
    tone: "rose",
  },
  {
    publisher: "India Shorts",
    headline:
      "Dr. Mona Dahiya on IVF Support for Couples Deciding Parenthood Later",
    href: "https://indiashorts.com/dr-mona-dahiya-best-ivf-doctor-in-noida/287166/",
    tone: "rose",
  },
  {
    publisher: "CEO Insights India",
    headline:
      "Dr Mona Dahiya on Breaking Common Fertility Myths That Confuse Couples",
    href: "https://www.ceoinsightsindia.com/news/dr-mona-dahiya-on-breaking-common-fertility-myths-that-confuse-couples-nwid-24101.html",
    tone: "rose",
  },
  {
    publisher: "Feminism in India",
    headline: "Dr Mona Dahiya's Take on Rising Infertility Among India's Youth",
    href: "https://feminisminindia.com/2026/05/21/dr-mona-dahiya-on-rising-infertility-among-young-indians/",
    tone: "rose",
  },
  {
    publisher: "Business News This Week",
    headline:
      "When Time Becomes the Biggest Factor in Family Planning: Insights from Dr Mona Dahiya",
    href: "https://businessnewsthisweek.com/business/dr-mona-dahiya-family-planning-little-angel-ivf/",
    tone: "blue",
  },
  {
    publisher: "NewsX",
    headline:
      "How the Best IVF Doctor in Noida, Dr. Mona Dahiya, Simplifies Fertility Treatment",
    href: "https://www.newsx.com/brand-desk/best-ivf-doctor-noida-dr-mona-dahiya-fertility-care-223885/",
    tone: "rose",
  },
  {
    publisher: "The Daily Guardian",
    headline: "What Makes Little Angel IVF the Best IVF Centre in Noida?",
    href: "https://thedailyguardian.com/brand-desk/little-angel-ivf-is-the-best-ivf-centre-in-noida-701612/amp/",
    tone: "navy",
  },
  {
    publisher: "The Second Angle",
    headline:
      "Best IVF Doctor in Delhi, Dr Mona Dahiya, on the New Psychology of Fertility Decision-Making",
    href: "https://thesecondangle.com/best-ivf-doctor-dr-mona-dahiya-on-new-psychology-of-fertility-decision-making/",
    tone: "blue",
  },
  {
    publisher: "The Sunday Guardian",
    headline:
      "Understanding Male Fertility Better with Little Angel IVF, Recognised as the Best IVF Centre in Ghaziabad",
    href: "https://sundayguardianlive.com/brand-desk/understanding-male-fertility-better-with-little-angel-ivf-recognised-as-the-best-ivf-centre-in-ghaziabad-198670/",
    tone: "rose",
  },
  {
    publisher: "Business Connect India",
    headline:
      "How Social Media is Changing Fertility Expectations in India – Perspective from the Best IVF Centre in Delhi",
    href: "https://businessconnectindia.in/best-ivf-centre-in-delhi-on-how-social-media-is-changing-fertility-expectations/",
    tone: "blue",
  },
  {
    publisher: "India Pharma Outlook",
    headline:
      "Personalized Fertility Care at Little Angel IVF, Best IVF Centre in Delhi",
    href: "https://www.indiapharmaoutlook.com/news/little-angel-ivf-personalized-care-at-delhi-s-best-ivf-centre-nwid-5349.html",
    tone: "blue",
  },
  {
    publisher: "Zee News",
    headline:
      "Rising Infertility Fuels Demand for the Best IVF Doctor in Noida",
    href: "https://zeenews.india.com/consumer-connect/best-ivf-doctor-in-noida-3057477.html",
    tone: "navy",
  },
  {
    publisher: "DNA India",
    headline:
      "What Makes an IVF Specialist the Best IVF Doctor in Noida?",
    href: "https://www.dnaindia.com/insights/report-what-makes-an-ivf-specialist-the-best-ivf-doctor-in-noida-3214216",
    tone: "rose",
  },
  {
    publisher: "eMedicoDiary",
    headline:
      "Beyond One-Size-Fits-All: Insights from the Best IVF Doctor in Noida",
    href: "https://emedicodiary.com/post/2281/best-ivf-doctor-in-noida",
    tone: "blue",
  },
];

export default function MediaFeatures() {
  return (
    <section className="relative overflow-hidden bg-pink py-6 sm:py-8 lg:py-10">
      <div className="page-container relative">
        <Reveal className="mb-8 sm:mb-10">
          <p className="text-[12px] font-semibold tracking-wide text-rose sm:text-[13px]">
            As featured in
          </p>

          <h2 className="font-serif mt-1.5 text-[2rem] leading-[1.18] font-normal tracking-tight text-ink sm:text-[2.5rem] lg:text-[2.75rem]">
            Media Features
          </h2>

          <p className="mt-2.5 max-w-2xl text-[13.5px] leading-relaxed text-ink/80 sm:text-[14.5px]">
            Browse interviews and feature stories about Dr. Mona Dahiya and her
            approach to fertility care.
          </p>
        </Reveal>

        <Stagger
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-5"
          stagger={0.025}
        >
          {mediaArticles.map((article, idx) => (
            <StaggerItem key={idx} variant="scaleIn" className="h-full">
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#fde2ec] bg-white shadow-[0_4px_18px_rgba(232,62,116,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-rose/45 hover:shadow-[0_12px_28px_rgba(232,62,116,0.14)]"
              >
                <div>
                  <PublisherLogo publisher={article.publisher} />

                  <div className="px-5 pt-3 pb-4">
                    <h3 className="font-sans text-[13.5px] leading-snug font-medium text-ink transition-colors group-hover:text-blue sm:text-[14px]">
                      {article.headline}
                    </h3>
                  </div>
                </div>

                <div className="px-5 pt-0 pb-5">
                  <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-rose transition-colors group-hover:text-blue group-hover:underline">
                    <span>Read article</span>
                    <span
                      aria-hidden
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </span>
                </div>
              </a>
            </StaggerItem>
          ))}
        </Stagger>

        <p className="mt-6 text-[12px] leading-relaxed text-ink/70 sm:mt-8 sm:text-[12.5px]">
          Articles open on the publisher&apos;s website. Publication names and
          logos belong to their respective owners.
        </p>
      </div>
    </section>
  );
}
