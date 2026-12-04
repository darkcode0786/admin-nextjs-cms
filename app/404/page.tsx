import type { Metadata } from "next";

import NotFoundHero from "@/components/sections/not-found/NotFoundHero";

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  const { resolveStaticMetadata } = await import("@/lib/cms/staticPages");
  return resolveStaticMetadata("/404", {
  title: "404 - Page Not Found | Dr. Mona Dahiya Fertility Specialist",
  description:
    "The requested page could not be found. Explore fertility treatments, clinic locations, or contact Dr. Mona Dahiya's team.",
  });
}

export default function Custom404Page() {
  return (
    <main className="flex min-h-[calc(100vh-200px)] flex-col justify-center bg-pink">
      <NotFoundHero />
    </main>
  );
}
