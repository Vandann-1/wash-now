import { Art } from "@/components/Art";
import { FinalCta, PageHeader } from "@/components/Blocks";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/about", "About Wash Now | Doorstep Car Care in Mira-Bhayander",
  "Wash Now makes car cleaning more convenient for everyday car owners by bringing water and equipment to their parking location.");

const sections = [
  ["Our Story", ["Getting a car washed usually means driving to a wash centre, waiting, and driving back. Wash Now works on a simpler idea: the wash should come to the car.", "Today we offer doorstep car care for everyday car owners in Mira-Bhayander."]],
  ["Our Approach", ["You choose a wash and tell us where you park. We arrive with the water and cleaning equipment and do the work there."]],
  ["What Makes Us Different", ["You don't need to travel. Prices are listed by vehicle size, and you can book a single wash or a monthly plan on WhatsApp."]],
  ["Our Commitment to Customers", ["We aim to be clear about what each service includes and what it costs, and to confirm your booking with you before we come. If something is not right, tell us."]],
] as const;

export default function About() {
  return (
    <>
      <PageHeader title="Your Time Matters. We Take Care of Your Car.">Wash Now is a doorstep car care service focused on making vehicle cleaning more convenient for everyday car owners.</PageHeader>
      <div className="wrap pb-16 sm:pb-24">
        <Art kind="exterior" className="aspect-[16/10] rounded-[2rem] sm:aspect-[21/9]" />
        <div className="mt-12">
          {sections.map(([title, paragraphs]) => (
            <section key={title} className="grid gap-3 border-t border-[#cfd9d1] py-10 md:grid-cols-[1fr_1.5fr]">
              <h2 className="!text-3xl">{title}</h2>
              <div className="grid max-w-xl gap-4 text-lg text-moss">{paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            </section>
          ))}
        </div>
      </div>
      <FinalCta title="Book your next wash." />
    </>
  );
}
