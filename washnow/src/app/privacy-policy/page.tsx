import { Legal } from "@/components/Legal";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/privacy-policy", "Privacy Policy | Wash Now", "How Wash Now handles the details you send when you book or make an inquiry.");

// TODO(owner): have this reviewed, and update it if you add analytics, payments or a database.
export default function Privacy() {
  return <Legal title="Privacy Policy" intro="What happens to the details you give us." sections={[
    ["What this website collects", "The booking and inquiry forms prepare a message in your browser. This website has no database and does not store what you type."],
    ["What you send us", "When you send a message by WhatsApp or email, we receive your number or email address and the details in the message, such as your name, vehicle and parking location."],
    ["How we use it", "We use those details to reply to you, arrange and carry out your wash, and manage your plan."],
    ["Other services", "WhatsApp and your email provider handle your messages under their own privacy policies. Our website host may keep standard technical logs."],
    ["Your choices", "You can ask us what details we hold about you, or ask us to correct or delete them."],
  ]} />;
}
