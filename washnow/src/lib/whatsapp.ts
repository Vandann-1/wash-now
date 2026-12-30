import { business } from "@/data/business";

export const whatsappUrl = (message: string) =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const generalMessage = "Hi Wash Now, I would like to book a car wash.";

export const serviceMessage = (name: string) =>
  `Hi Wash Now, I would like to book the ${name}.\n\nMy vehicle: \nMy parking location: \nPreferred date and time: `;

export const areaMessage = (area: string, society: string) =>
  [
    "Hi Wash Now, do you serve my location?",
    `Area: ${area}`,
    society && `Society / apartment: ${society}`,
  ].filter(Boolean).join("\n");

/** Turns label/value pairs into a WhatsApp message, skipping empty values. */
export const summaryMessage = (title: string, rows: [string, string][]) =>
  [title, "", ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join("\n");
