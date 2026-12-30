/**
 * Editable content that depends on the business confirming facts.
 */

/** Set verified: true once you are sure you serve the area. Until then the site asks customers to check. */
export const areas = [
  { name: "Mira Road", verified: false },
  { name: "Bhayandar East", verified: false },
  { name: "Bhayandar West", verified: false },
  { name: "Kashimira", verified: false },
];

/** Add only real reviews, with the customer's permission. Empty list shows a placeholder. */
export const reviews: { name: string; area: string; text: string }[] = [];

/**
 * confirmed: false means the policy is not decided yet. The site then says it will be
 * confirmed on WhatsApp. Write your real policy in `answer` and set confirmed: true.
 */
export const faqs: { group: "plans" | "general"; q: string; answer: string; confirmed: boolean }[] = [
  { group: "plans", q: "How do monthly plans work?", confirmed: true,
    answer: "You choose a plan and your vehicle size. The plan includes 4 scheduled visits in a month, with the washes listed for that plan." },
  { group: "plans", q: "How are visits scheduled?", confirmed: false,
    answer: "We agree your visit days and times with you on WhatsApp before the plan starts." },
  { group: "plans", q: "What happens if I miss a visit?", confirmed: false,
    answer: "Please ask us about missed visits on WhatsApp before you start a plan." },
  { group: "plans", q: "How do I pay?", confirmed: false,
    answer: "We confirm payment options and timing with you on WhatsApp. This website does not take payments." },
  { group: "plans", q: "Can I cancel or reschedule?", confirmed: false,
    answer: "Message us on WhatsApp as early as you can, and ask about our cancellation terms before you book." },
  { group: "general", q: "Do you bring your own water?", confirmed: true,
    answer: "Yes. We bring the water and cleaning equipment to your parking location." },
  { group: "general", q: "Do you need a power connection?", confirmed: false,
    answer: "Ask us when you book, and tell us what is available at your parking spot." },
  { group: "general", q: "Is my booking confirmed when I send the form?", confirmed: true,
    answer: "No. The form prepares a WhatsApp message. Your booking is confirmed only after we reply." },
  { group: "general", q: "When can I contact you?", confirmed: true,
    answer: "Our contact hours are 6:00 AM to 6:00 PM." },
];

/**
 * Real photos: put files in /public/images and set the path here, e.g. "/images/exterior.jpg".
 * While a value is null, an illustration is shown.
 */
export const photos: Record<"hero" | "exterior" | "interior", string | null> = {
  hero: null,
  exterior: null,
  interior: null,
};
