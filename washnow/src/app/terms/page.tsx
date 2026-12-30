import { Legal } from "@/components/Legal";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/terms", "Terms & Conditions | Wash Now", "Terms for booking Wash Now doorstep car washing and monthly plans.");

// TODO(owner): add your payment, cancellation, missed-visit and damage policies, then have this reviewed.
export default function Terms() {
  return <Legal title="Terms & Conditions" intro="The basics of booking a wash with us." sections={[
    ["Bookings", "Sending the form or a message is a request. A booking is confirmed only when we reply and confirm it."],
    ["Prices", "Prices depend on vehicle size and are shown on the pricing page. We confirm the price with you when we confirm your booking."],
    ["Parking and access", "Please make sure your car can be reached and that you have any permission your society or building requires for washing there."],
    ["Your belongings", "Please remove valuables from your car before the visit."],
    ["Payment, cancellation and missed visits", "Please ask us for the current terms before you book. We will confirm them with you on WhatsApp."],
  ]} />;
}
