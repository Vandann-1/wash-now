import Link from "next/link";
import { Art } from "@/components/Art";
import { FinalCta, PageHeader, WhatsAppButton } from "@/components/Blocks";
import { PriceTable } from "@/components/Pricing";
import { Includes } from "@/components/ServiceCard";
import { services } from "@/data/pricing";
import { pageMeta } from "@/lib/seo";
import { serviceMessage } from "@/lib/whatsapp";

export const metadata = pageMeta("/services", "Exterior Foam Wash & Complete Car Care | Wash Now",
  "Home car washing services in Mira-Bhayander: exterior foam wash and complete car care, with prices by vehicle size.");

export default function Services() {
  return (
    <>
      <PageHeader title="Our car wash services">Two clear options, both done at your parking location. Want regular washing? See our <Link className="link" href="/pricing#monthly">monthly plans</Link>.</PageHeader>
      <div className="wrap grid gap-16 pb-16 sm:gap-24 sm:pb-24">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} className="grid scroll-mt-24 items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <Art kind={s.image} className={`aspect-[4/3] rounded-[2rem] lg:sticky lg:top-28 ${i % 2 ? "lg:order-2" : ""}`} />
            <div>
              <h2>{s.name}</h2>
              <p className="lead mt-3 mb-6">{s.description}</p>
              <h3 className="mb-3 !text-xl">What&apos;s included</h3>
              <Includes service={s} />
              <h3 className="mt-8 mb-2 !text-xl">Prices</h3>
              <PriceTable service={s} />
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton label="Book This Service" message={serviceMessage(s.name)} />
                <Link href={`/book?service=${s.id}`} className="btn btn-line">Use the booking form</Link>
              </div>
            </div>
          </section>
        ))}
      </div>
      <FinalCta />
    </>
  );
}
