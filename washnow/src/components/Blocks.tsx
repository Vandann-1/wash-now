import Link from "next/link";
import { ChevronDown, MessageCircle } from "lucide-react";
import { faqs } from "@/data/content";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";

export function PageHeader({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="wrap pt-12 pb-10 sm:pt-20 sm:pb-14">
      <h1 className="max-w-4xl">{title}</h1>
      <p className="lead mt-5">{children}</p>
    </div>
  );
}

export function WhatsAppButton({ message = generalMessage, label, className = "btn btn-primary" }: { message?: string; label: string; className?: string }) {
  return (
    <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className={className}>
      <MessageCircle size={20} aria-hidden />{label}
    </a>
  );
}

export function FinalCta({ title = "Your Car Deserves a Wash." }: { title?: string }) {
  return (
    <section className="wrap pb-16 sm:pb-24">
      <div className="rounded-[2rem] bg-lime px-6 py-14 text-center sm:py-20">
        <h2 className="sm:!text-5xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-md text-lg">Tell us your car and parking spot. We reply to confirm your slot.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <WhatsAppButton label="Book Through WhatsApp" className="btn btn-dark" />
          <Link href="/book" className="btn btn-line">Use the booking form</Link>
        </div>
      </div>
    </section>
  );
}

export function Faq({ group }: { group: "plans" | "general" }) {
  return (
    <div className="grid max-w-3xl gap-3">
      {faqs.filter((f) => f.group === group).map((f) => (
        <details key={f.q} className="group rounded-2xl bg-white">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-5 py-4 text-lg font-semibold">
            {f.q}<ChevronDown className="shrink-0 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <div className="px-5 pb-5 text-moss">
            <p>{f.answer}</p>
            {!f.confirmed && <p className="mt-2"><a className="link text-forest" href={whatsappUrl(`Hi Wash Now, I have a question: ${f.q}`)} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a></p>}
          </div>
        </details>
      ))}
    </div>
  );
}
