import Link from "next/link";
import { business, fullAddress, nav } from "@/data/business";
import { services } from "@/data/pricing";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";
import { Logo } from "./Logo";

export function Footer() {
  const a = "inline-block py-1.5 text-[#c9d6ce] hover:text-white hover:underline";
  return (
    <footer className="on-dark bg-forest pt-14 pb-28 text-white lg:pb-10">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-[#c9d6ce]">Doorstep car washing and car care at your parking spot in Mira-Bhayander.</p>
        </div>
        <nav aria-label="Footer">
          <p className="mb-2 font-bold">Pages</p>
          <ul>{[...nav, { href: "/book", label: "Book a Wash" }, { href: "/faq", label: "FAQ" }].map((n) => (
            <li key={n.href}><Link className={a} href={n.href}>{n.label}</Link></li>))}</ul>
        </nav>
        <div>
          <p className="mb-2 font-bold">Services</p>
          <ul>
            {services.map((s) => <li key={s.id}><Link className={a} href={`/services#${s.id}`}>{s.name}</Link></li>)}
            <li><Link className={a} href="/pricing#monthly">Monthly plans</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-2 font-bold">Contact</p>
          <ul>
            <li><a className={a} href={business.phoneHref}>{business.phoneDisplay}</a></li>
            <li><a className={a} href={whatsappUrl(generalMessage)} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
            <li><a className={`${a} break-all`} href={`mailto:${business.email}`}>{business.email}</a></li>
          </ul>
          <p className="mt-2 text-[#c9d6ce]">{fullAddress}</p>
        </div>
      </div>
      <div className="wrap mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-6 text-sm">
        <p className="text-[#c9d6ce]">© {new Date().getFullYear()} {business.name}</p>
        <div className="flex gap-6">
          <Link className={a} href="/privacy-policy">Privacy Policy</Link>
          <Link className={a} href="/terms">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
