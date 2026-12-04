import type { Metadata } from "next";

export { default } from "@/app/ivf-cost-emi/page";

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  const { resolveStaticMetadata } = await import("@/lib/cms/staticPages");
  return resolveStaticMetadata("/ivf-cost-insurance-financing", {
    title: "IVF Cost, Insurance & Financing | Dr. Mona Dahiya",
    description:
      "Transparent medical costs of IVF treatment at Noida, Delhi and Ghaziabad by Dr Mona Dahiya, with health insurance details and flexible EMI plans from leading banks and NBFCs.",
  });
}
