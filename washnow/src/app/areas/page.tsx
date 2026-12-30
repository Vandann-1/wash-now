import { MapPin } from "lucide-react";
import { AreaChecker } from "@/components/AreaChecker";
import { FinalCta, PageHeader, WhatsAppButton } from "@/components/Blocks";
import { areas } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/areas", "Car Wash in Mira Road & Bhayandar: Service Areas | Wash Now",
  "Check doorstep car wash availability in Mira Road, Bhayandar East, Bhayandar West and Kashimira.");

export default function Areas() {
  return (
    <>
      <PageHeader title="We Come to Your Parking Spot.">Wash Now is a doorstep service. We wash your car where it is parked, so you don&apos;t have to drive anywhere.</PageHeader>
      <div className="wrap grid gap-10 pb-16 sm:pb-24 lg:grid-cols-2">
        <div>
          <h2 className="!text-3xl">Areas in Mira-Bhayander</h2>
          <ul className="mt-5">
            {areas.map((a) => (
              <li key={a.name} className="flex flex-wrap items-center justify-between gap-2 border-t border-[#cfd9d1] py-4">
                <span className="flex items-center gap-3 text-lg font-semibold"><MapPin aria-hidden />{a.name}</span>
                <span className="text-moss">{a.verified ? "Available" : "Confirm with us"}</span>
              </li>
            ))}
          </ul>
          <p className="border-t border-[#cfd9d1] pt-4 text-moss">Nearby but not listed? Ask us. We may add more areas as we grow.</p>
          <h2 className="mt-12 !text-3xl">How to share your location</h2>
          <ol className="mt-4 grid list-decimal gap-2 pl-6">
            <li>Open our WhatsApp chat.</li>
            <li>Tap the attachment button (paperclip or plus).</li>
            <li>Choose Location, then send your current location or parking spot.</li>
            <li>Add your society name and parking number.</li>
          </ol>
          <div className="mt-5"><WhatsAppButton label="Ask on WhatsApp" message="Hi Wash Now, do you serve my location? I will share it here." className="btn btn-line" /></div>
        </div>
        <div className="lg:self-start"><AreaChecker /></div>
      </div>
      <FinalCta />
    </>
  );
}
