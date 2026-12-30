import { Suspense } from "react";
import { PageHeader, WhatsAppButton } from "@/components/Blocks";
import { BookingForm } from "@/components/BookingForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/book", "Book a Doorstep Car Wash on WhatsApp | Wash Now",
  "Book a mobile car wash in Mira-Bhayander. Fill in your details, check the summary and send it on WhatsApp.");

export default function Book() {
  return (
    <>
      <PageHeader title="Book a wash">Fill in your details, check them, then send them to us on WhatsApp. Your booking is confirmed only after we reply.</PageHeader>
      <div className="wrap max-w-3xl pb-16 sm:pb-24">
        <Suspense fallback={<p className="panel" role="status">Loading the booking form…</p>}>
          <BookingForm />
        </Suspense>
        <noscript><p className="mt-4">The form needs JavaScript. You can message us on WhatsApp instead.</p></noscript>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <p className="text-moss">Prefer to just chat?</p>
          <WhatsAppButton label="Message us" className="btn btn-line" />
        </div>
      </div>
    </>
  );
}
