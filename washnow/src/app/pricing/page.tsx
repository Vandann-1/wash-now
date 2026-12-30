import { Faq, FinalCta, PageHeader } from "@/components/Blocks";
import { OneTimePrices, Plans } from "@/components/Pricing";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/pricing", "Car Wash Prices & Monthly Packages | Wash Now",
  "Compare one-time car wash prices and monthly car wash packages in Mira-Bhayander for hatchbacks, sedans, SUVs and 7-seaters.");

export default function Pricing() {
  return (
    <>
      <PageHeader title="Pricing and monthly plans">Prices depend on your vehicle size. Wash once, or save with a plan of 4 visits a month.</PageHeader>
      <section className="wrap pb-16 sm:pb-24" id="one-time">
        <h2 className="mb-8">One-time washes</h2>
        <OneTimePrices />
      </section>
      <section id="monthly" className="section scroll-mt-16 bg-sage">
        <div className="wrap">
          <h2>Monthly plans</h2>
          <p className="lead mt-3 mb-8">Pick how much cleaning you want on each of your 4 visits. The green and dark blocks show what you get each time.</p>
          <Plans />
        </div>
      </section>
      <section className="section wrap">
        <h2 className="mb-8">Questions about monthly plans</h2>
        <Faq group="plans" />
      </section>
      <FinalCta />
    </>
  );
}
