import Link from "next/link";
import { Check } from "lucide-react";
import { rupees, startingPrice, type Service } from "@/data/pricing";
import { Art } from "./Art";

export function Includes({ service }: { service: Service }) {
  return (
    <>
      {service.includesLead && <p className="font-semibold">{service.includesLead}</p>}
      <ul className="mt-3 grid gap-2">
        {service.includes.map((i) => (
          <li key={i} className="flex gap-2"><Check size={20} className="mt-1 shrink-0 text-[#4d7c1f]" aria-hidden />{i}</li>
        ))}
      </ul>
    </>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-white">
      <Art kind={service.image} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3>{service.name}</h3>
        <p className="mt-2 mb-5 text-moss">{service.short}</p>
        <Includes service={service} />
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
          <p className="text-moss">Starting <span className="font-display text-4xl font-extrabold text-forest">{rupees(startingPrice(service))}</span></p>
          <Link href={`/services#${service.id}`} className="btn btn-line">View Details<span className="sr-only">: {service.name}</span></Link>
        </div>
      </div>
    </article>
  );
}
