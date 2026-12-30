import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader, WhatsAppButton } from "@/components/Blocks";
import { InquiryForm } from "@/components/InquiryForm";
import { business, fullAddress } from "@/data/business";
import { pageMeta } from "@/lib/seo";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";

export const metadata = pageMeta("/contact", "Contact Wash Now | WhatsApp, Call or Email",
  "Contact Wash Now for a doorstep car wash in Mira-Bhayander. WhatsApp or call +91 80973 67723, 6 AM to 6 PM.");

export default function Contact() {
  const rows = [
    { icon: MessageCircle, label: "WhatsApp", value: business.phoneDisplay, href: whatsappUrl(generalMessage) },
    { icon: Phone, label: "Phone", value: business.phoneDisplay, href: business.phoneHref },
    { icon: Mail, label: "Email", value: business.email, href: `mailto:${business.email}` },
    { icon: MapPin, label: "Location", value: fullAddress },
    { icon: Clock, label: "Contact hours", value: business.hours },
  ];
  return (
    <>
      <PageHeader title="Contact us">WhatsApp is the quickest way to book. You can also call or email. To book a wash, use the <Link href="/book" className="link">booking form</Link>.</PageHeader>
      <div className="wrap grid gap-10 pb-16 sm:pb-24 lg:grid-cols-2">
        <div>
          <div className="flex flex-wrap gap-3">
            <WhatsAppButton label="WhatsApp us" />
            <a href={business.phoneHref} className="btn btn-dark"><Phone size={20} aria-hidden />Call</a>
            <a href={`mailto:${business.email}`} className="btn btn-line"><Mail size={20} aria-hidden />Email</a>
          </div>
          <dl className="mt-8">
            {rows.map((r) => (
              <div key={r.label} className="flex gap-4 border-t border-[#cfd9d1] py-4">
                <r.icon className="mt-1 shrink-0" aria-hidden />
                <div className="min-w-0">
                  <dt className="text-moss">{r.label}</dt>
                  <dd className="text-lg font-semibold break-words">{r.href ? <a href={r.href} className="hover:underline">{r.value}</a> : r.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
        <InquiryForm />
      </div>
    </>
  );
}
