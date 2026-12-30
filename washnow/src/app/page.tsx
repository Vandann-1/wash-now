import Link from "next/link";
import { Car, Clock, Droplets, ListChecks, MapPin, MessageSquareQuote, Sparkles, SlidersHorizontal, Truck } from "lucide-react";
import { Art } from "@/components/Art";
import { ServiceCard } from "@/components/ServiceCard";
import { Plans } from "@/components/Pricing";
import { FinalCta } from "@/components/Blocks";
import { areas, reviews } from "@/data/content";
import { rupees, services, startingPrice } from "@/data/pricing";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/", "Doorstep Car Wash in Mira-Bhayander | Wash Now",
  "Mobile car wash at your parking spot in Mira-Bhayander. Exterior foam wash, complete car care and monthly packages. Book on WhatsApp.");

const steps = [
  { icon: ListChecks, title: "Choose your wash", text: "Pick a single wash or a monthly plan." },
  { icon: MapPin, title: "Share your location", text: "Send your society and parking details on WhatsApp." },
  { icon: Truck, title: "We arrive at your doorstep", text: "We bring the water and equipment with us." },
  { icon: Sparkles, title: "Enjoy your clean car", text: "Drive off without a trip to a wash centre." },
];
const benefits = [
  { icon: Clock, title: "Save your time", text: "No driving to a car wash and no waiting in a queue." },
  { icon: Droplets, title: "We bring the setup", text: "Water, equipment and care come to your parking spot." },
  { icon: Car, title: "Cleaned where you park", text: "Your car stays in its parking space while we work." },
  { icon: SlidersHorizontal, title: "Flexible washing options", text: "Wash once, or choose a plan with 4 visits a month." },
];

export default function Home() {
  return (
    <>
      <section className="wrap grid items-center gap-8 pt-8 pb-14 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:py-20">
        <div>
          <h1 className="lg:!text-6xl">A Cleaner Car. <span className="block">Without Leaving Home.</span></h1>
          <p className="lead mt-5">Professional doorstep car care across Mira-Bhayander. We bring the water, equipment and care directly to your parking location.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/book" className="btn btn-primary">Book Your Wash</Link>
            <Link href="/services" className="btn btn-line">Explore Services</Link>
          </div>
          <p className="mt-5 font-semibold">Washes from {rupees(Math.min(...services.map(startingPrice)))}. Monthly plans available.</p>
        </div>
        <Art kind="hero" priority className="aspect-[4/3] rounded-[2rem] rounded-br-[6rem] lg:aspect-[6/5]" />
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <h2>How it works</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 lg:block">
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-lime"><s.icon aria-hidden /></span>
                <div className="lg:mt-5 lg:border-t-2 lg:border-dashed lg:border-sage lg:pt-4">
                  <h3 className="!text-xl">{i + 1}. {s.title}</h3>
                  <p className="mt-1 text-moss">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section wrap">
        <h2>Popular services</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">{services.map((s) => <ServiceCard key={s.id} service={s} />)}</div>
      </section>

      <section className="section bg-sage">
        <div className="wrap">
          <h2>Monthly memberships</h2>
          <p className="lead mt-3 mb-8">4 scheduled visits a month, at a lower price than booking each wash on its own.</p>
          <Plans showLink />
        </div>
      </section>

      <section className="section wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <h2>Why choose Wash Now?</h2>
        <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {benefits.map((b) => (
            <li key={b.title}>
              <b.icon size={30} aria-hidden />
              <h3 className="mt-3 !text-xl">{b.title}</h3>
              <p className="mt-1 text-moss">{b.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section bg-white">
        <div className="wrap flex flex-col items-start gap-6">
          <h2>Where we work</h2>
          <p className="lead">We wash cars at parking locations in Mira-Bhayander. Check that we can reach yours before you book.</p>
          <ul className="flex flex-wrap gap-3">
            {areas.map((a) => <li key={a.name} className="flex items-center gap-2 rounded-full bg-sage px-5 py-2.5 font-semibold"><MapPin size={18} aria-hidden />{a.name}</li>)}
          </ul>
          <Link href="/areas" className="btn btn-dark">Check Availability</Link>
        </div>
      </section>

      <section className="section wrap">
        <h2>Customer reviews</h2>
        {reviews.length ? (
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name + r.text} className="panel">
                <blockquote>{r.text}</blockquote>
                <figcaption className="mt-4 font-semibold">{r.name}, {r.area}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-center rounded-3xl border-2 border-dashed border-[#b9c6bc] px-6 py-12 text-center">
            <MessageSquareQuote size={32} aria-hidden />
            <p className="mt-3 text-lg font-semibold">No reviews published here yet.</p>
            <p className="mt-1 max-w-md text-moss">Had a wash with us? Send us your feedback on the <Link href="/contact" className="link text-forest">contact page</Link>.</p>
          </div>
        )}
      </section>

      <FinalCta />
    </>
  );
}
