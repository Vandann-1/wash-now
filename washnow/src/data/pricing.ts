/** All prices live in this file only. Savings and "starting from" figures are calculated from it. */
export const categories = [
  { id: "small", label: "Hatchbacks & Compact SUVs", types: ["Hatchback", "Compact SUV"] },
  { id: "large", label: "Sedans, SUVs & 7-Seaters", types: ["Sedan", "SUV", "7-Seater"] },
] as const;

export type CategoryId = (typeof categories)[number]["id"];
type Prices = Record<CategoryId, number>;

export type Service = {
  id: "exterior-foam-wash" | "complete-car-care";
  name: string;
  short: string;
  description: string;
  includes: string[];
  includesLead?: string;
  prices: Prices;
  image: "exterior" | "interior";
};

const exteriorIncludes = ["High-pressure washing", "Exterior foam wash", "Tyre polish", "Windshield cleaning"];

export const services: Service[] = [
  {
    id: "exterior-foam-wash",
    name: "Exterior Foam Wash",
    short: "Foam and pressure wash to clear everyday dirt from the outside.",
    description:
      "A convenient exterior cleaning service designed to remove everyday dirt and keep your vehicle looking clean.",
    includes: exteriorIncludes,
    prices: { small: 300, large: 400 },
    image: "exterior",
  },
  {
    id: "complete-car-care",
    name: "Complete Car Care",
    short: "The exterior wash plus a full clean of the inside.",
    description: "A more comprehensive cleaning package covering both exterior and interior care.",
    includesLead: "Everything in Exterior Foam Wash, plus:",
    includes: ["Dashboard cleaning", "Glass cleaning", "Seat cleaning", "Vacuum cleaning", "Plastic cladding polishing"],
    prices: { small: 500, large: 600 },
    image: "interior",
  },
];

export type Plan = {
  id: "exterior-care-combo" | "complete-care-combo";
  name: string;
  summary: string;
  visits: Service["id"][];
  prices: Prices;
  /** Earlier list price, only where the business has stated one. */
  previousPrices?: Prices;
};

export const plans: Plan[] = [
  {
    id: "exterior-care-combo",
    name: "Exterior Care Combo",
    summary: "A clean exterior all month, with one visit that does the inside too.",
    visits: ["exterior-foam-wash", "exterior-foam-wash", "exterior-foam-wash", "complete-car-care"],
    prices: { small: 1200, large: 1600 },
  },
  {
    id: "complete-care-combo",
    name: "Complete Care Combo",
    summary: "Inside and outside cleaned on every visit.",
    visits: ["complete-car-care", "complete-car-care", "complete-car-care", "complete-car-care"],
    prices: { small: 1800, large: 2200 },
    previousPrices: { small: 2000, large: 2400 },
  },
];

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const startingPrice = (s: Service) => Math.min(...Object.values(s.prices));
export const serviceById = (id: Service["id"]) => services.find((s) => s.id === id)!;
/** What the same visits cost if booked one at a time. */
export const singleWashTotal = (p: Plan, c: CategoryId) =>
  p.visits.reduce((sum, id) => sum + serviceById(id).prices[c], 0);
