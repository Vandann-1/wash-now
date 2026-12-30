import { Faq, FinalCta, PageHeader } from "@/components/Blocks";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/faq", "FAQ: Doorstep Car Wash Questions | Wash Now",
  "Answers about Wash Now bookings, water and equipment, monthly plans, payment and rescheduling.");

export default function FaqPage() {
  return (
    <>
      <PageHeader title="Frequently asked questions">Can&apos;t find your answer? Message us on WhatsApp.</PageHeader>
      <div className="wrap grid gap-12 pb-16 sm:pb-24">
        <section><h2 className="mb-6 !text-3xl">Booking and washing</h2><Faq group="general" /></section>
        <section><h2 className="mb-6 !text-3xl">Monthly plans</h2><Faq group="plans" /></section>
      </div>
      <FinalCta />
    </>
  );
}
