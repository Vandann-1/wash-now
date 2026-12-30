"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { business } from "@/data/business";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";

/** Fixed booking bar on phones. Hidden on forms so it never covers a field. */
export function MobileBar() {
  const path = usePathname().replace(/\/$/, "");
  if (path === "/book" || path === "/contact") return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-sage bg-white px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <a href={business.phoneHref} aria-label="Call Wash Now" className="btn btn-line !px-4"><Phone size={20} aria-hidden /></a>
      <a href={whatsappUrl(generalMessage)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="btn btn-line !px-4"><MessageCircle size={20} aria-hidden /></a>
      <Link href="/book" className="btn btn-primary flex-1">Book a Wash</Link>
    </div>
  );
}
