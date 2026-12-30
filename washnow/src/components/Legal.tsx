import { business } from "@/data/business";
import { PageHeader } from "./Blocks";

export function Legal({ title, intro, sections }: { title: string; intro: string; sections: [string, string][] }) {
  return (
    <>
      <PageHeader title={title}>{intro}</PageHeader>
      <div className="wrap max-w-3xl pb-16 sm:pb-24">
        <div className="panel grid gap-7">
          {sections.map(([h, p]) => <section key={h}><h2 className="!text-2xl">{h}</h2><p className="mt-2 text-moss">{p}</p></section>)}
          <section>
            <h2 className="!text-2xl">Contact us</h2>
            <p className="mt-2 text-moss">WhatsApp or call {business.phoneDisplay}, or email <a className="link break-all" href={`mailto:${business.email}`}>{business.email}</a>.</p>
          </section>
        </div>
      </div>
    </>
  );
}
