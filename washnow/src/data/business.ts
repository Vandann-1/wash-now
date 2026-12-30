/** One place for every business detail. Change it here and the whole site updates. */
export const business = {
  name: "Wash Now",
  url: "https://washnow.co.in",
  tagline: "Doorstep car washing and car care in Mira-Bhayander.",
  phoneDisplay: "+91 80973 67723",
  phoneHref: "tel:+918097367723",
  whatsappNumber: "918097367723",
  // TODO(owner): confirm this address. The brief had a space in it ("washn ow...").
  email: "washnow.doorstep@gmail.com",
  city: "Mira-Bhayander",
  district: "Thane",
  state: "Maharashtra",
  pincode: "401107",
  country: "India",
  hours: "6:00 AM to 6:00 PM",
} as const;

export const fullAddress = `${business.city}, ${business.district}, ${business.state} ${business.pincode}, ${business.country}`;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/areas", label: "Service Areas" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];
