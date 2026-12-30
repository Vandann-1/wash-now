import Link from "next/link";
import { categories, plans, rupees, services, singleWashTotal, type Plan, type Service } from "@/data/pricing";

export function PriceTable({ service }: { service: Service }) {
  return (
    <table className="w-full text-left">
      <caption className="sr-only">{service.name} prices by vehicle</caption>
      <thead className="sr-only"><tr><th>Vehicle</th><th>Price</th></tr></thead>
      <tbody>
        {categories.map((c) => (
          <tr key={c.id} className="border-t border-sage">
            <th scope="row" className="py-3 pr-3 font-medium">{c.label}</th>
            <td className="py-3 text-right font-display text-2xl font-extrabold">{rupees(service.prices[c.id])}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function OneTimePrices() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {services.map((s) => (
        <div key={s.id} className="panel">
          <h3 className="mb-4">{s.name}</h3>
          <PriceTable service={s} />
          <Link href={`/book?service=${s.id}`} className="btn btn-primary mt-5 w-full">Book {s.name}</Link>
        </div>
      ))}
    </div>
  );
}

/** The four visits in a month, so the difference between plans is visible at a glance. */
function Visits({ plan }: { plan: Plan }) {
  return (
    <ol className="grid grid-cols-2 gap-2 lg:grid-cols-4" aria-label="Your 4 visits">
      {plan.visits.map((id, i) => {
        const full = id === "complete-car-care";
        return (
          <li key={i} className={`rounded-xl px-1 py-3 text-center text-sm leading-tight ${full ? "bg-forest text-white" : "bg-lime text-forest"}`}>
            <span className="block text-xs">Visit {i + 1}</span>
            <span className="font-bold">{full ? "Complete" : "Exterior"}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function PlanCard({ plan, showLink = false }: { plan: Plan; showLink?: boolean }) {
  const counts = services
    .map((s) => ({ name: s.id === "complete-car-care" ? "Complete Car Care Wash" : s.name, n: plan.visits.filter((v) => v === s.id).length }))
    .filter((c) => c.n);
  return (
    <article className="panel flex flex-col">
      <h3>{plan.name}</h3>
      <p className="mt-2 mb-5 text-moss">{plan.summary}</p>
      <Visits plan={plan} />
      <ul className="mt-4 text-moss">
        {counts.map((c) => <li key={c.name}>{c.n} × {c.name}{c.n > 1 && (c.name.endsWith("Wash") ? "es" : "s")}</li>)}
        <li>4 scheduled visits per month</li>
      </ul>
      <dl className="mt-5 mb-6">
        {categories.map((c) => {
          const was = plan.previousPrices?.[c.id];
          const saving = (was ?? singleWashTotal(plan, c.id)) - plan.prices[c.id];
          return (
            <div key={c.id} className="border-t border-sage py-3">
              <dt className="font-medium">{c.label}</dt>
              <dd className="flex flex-wrap items-baseline gap-x-3">
                <span><span className="font-display text-3xl font-extrabold">{rupees(plan.prices[c.id])}</span> a month</span>
                {was && <s className="text-moss"><span className="sr-only">Earlier price </span>{rupees(was)}</s>}
                {saving > 0 && (
                  <span className="rounded-full bg-sage px-3 py-0.5 text-sm font-semibold">
                    Save {rupees(saving)}{was ? "" : " vs single washes"}
                  </span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
      <div className="mt-auto grid gap-3">
        <Link href={`/book?plan=${plan.id}`} className="btn btn-primary">Choose {plan.name}</Link>
        {showLink && <Link href="/pricing#monthly" className="link justify-self-center">Compare prices</Link>}
      </div>
    </article>
  );
}

export function Plans({ showLink = false }: { showLink?: boolean }) {
  return <div className="grid gap-5 md:grid-cols-2">{plans.map((p) => <PlanCard key={p.id} plan={p} showLink={showLink} />)}</div>;
}

