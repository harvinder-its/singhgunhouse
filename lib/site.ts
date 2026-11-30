// All homepage content lives here, so the store's details, products and copy
// can be updated without touching any component.

export const site = {
  name: "Singh Gun House",
  namePa: "ਸਿੰਘ ਗੰਨ ਹਾਊਸ",
  founded: 1975,
  address: {
    line1: "SCO 38-39, Sector 17-A",
    landmark: "Near Taj Hotel",
    city: "Chandigarh",
    pin: "160017",
  },
  hours: {
    short: "Mon to Sat, 10 AM to 6:30 PM",
    long: "Monday to Saturday, 10 AM to 6:30 PM",
    closed: "Sunday closed",
  },
  phone: { display: "+91 93161 14971", tel: "+919316114971" },
  landline: { display: "0172-2707542", tel: "+911722707542" },
  // TODO: confirm the store's WhatsApp number with the client.
  whatsapp: "919316114971",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Singh+Gun+House+Sector+17+Chandigarh",
  mapEmbed:
    "https://www.google.com/maps?q=Singh+Gun+House,+SCO+38-39,+Sector+17A,+Chandigarh&output=embed",
  owner: "Jugraj Singh Mann",
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const complianceLine =
  "All firearm and ammunition sales are made in person at our store, only to holders of a valid arms licence, as per the Arms Act, 1959 and the Arms Rules, 2016. We do not sell online.";

export const nav = [
  { label: "Our Story", href: "#heritage" },
  { label: "The Gunroom", href: "#gunroom" },
  { label: "Services", href: "#services" },
  { label: "Licence Help", href: "#licence" },
  { label: "Visit", href: "#visit" },
];

export const trust = [
  { title: "Est. 1975", text: "Five decades in business" },
  { title: "Licensed", text: "Authorised arms dealer" },
  { title: "Google", text: "Read our reviews", href: site.mapsUrl },
  { title: "Sector 17-A", text: "Near Taj Hotel, Chandigarh" },
];

export const categories = [
  { n: "i.", name: "Pistols & Revolvers", text: "For licence holders, with full documentation.", slug: "pistols-revolvers" },
  { n: "ii.", name: "Rifles", text: "Sporting and target rifles in common bores.", slug: "rifles" },
  { n: "iii.", name: "Shotguns", text: "Single and double barrel, for sport shooting.", slug: "shotguns" },
  { n: "iv.", name: "Air Guns & CO2", text: "Air rifles and pistols for target practice and sport.", slug: "air-guns" },
  { n: "v.", name: "Ammunition & Accessories", text: "Cartridges for licence holders, cases and cleaning kits.", slug: "ammunition-accessories" },
  { n: "vi.", name: "Antique & Collectable", text: "Guidance for collectors and families with heirloom pieces.", slug: "antique-collectable" },
];

export type Product = {
  kind: string;
  name: string;
  specs: [string, string][];
};

// Illustrative listings. Replace with the store's confirmed stock list.
export const products: Product[] = [
  { kind: "Shotgun", name: "Double Barrel Shotgun", specs: [["Bore", "12 Bore"], ["Action", "Side by side, break action"], ["Licence", "Required"]] },
  { kind: "Rifle", name: "Bolt Action Sporting Rifle", specs: [["Bore", ".315 Bore"], ["Action", "Bolt action"], ["Licence", "Required"]] },
  { kind: "Revolver", name: "Six Shot Revolver", specs: [["Bore", ".32 Bore"], ["Action", "Double action"], ["Licence", "Required"]] },
  { kind: "Air Rifle", name: "Break Barrel Air Rifle", specs: [["Calibre", ".177 (4.5 mm)"], ["Use", "Target and sport"], ["Licence", "Confirmed per model"]] },
  { kind: "Air Pistol", name: "CO2 Air Pistol", specs: [["Calibre", ".177 (4.5 mm)"], ["Power", "CO2 capsule"], ["Licence", "Confirmed per model"]] },
  { kind: "Accessories", name: "Gun Care & Cleaning Kit", specs: [["Fits", "Most common bores"], ["Includes", "Rods, brushes, oil, case"], ["Licence", "Not required"]] },
];

// TODO: replace with the brands the store actually carries (logo files in /public/brands).
export const brands: { name: string; logo?: string }[] = Array.from({ length: 6 }, () => ({ name: "Brand logo" }));

export const timeline = [
  { year: "1975", text: "The store opens at SCO 38-39, Sector 17-A" },
  { year: "Decades", text: "Serving generations of licence holders and collectors" },
  { year: "Today", text: "Still family run, still by the book" },
];

export const services = [
  { title: "Servicing & Cleaning", text: "Thorough cleaning, lubrication and inspection to keep your firearm safe and reliable." },
  { title: "Repairs", text: "Careful repair and part replacement, carried out as the rules require." },
  { title: "Valuation", text: "An honest assessment of firearms, including antique and inherited pieces." },
  { title: "Safe Custody", text: "Secure deposit of licensed firearms when you need it, with proper records." },
];

export const guides = [
  { title: "Applying for a new licence", text: "Eligibility, documents and what to expect." },
  { title: "Renewing your licence", text: "When to renew and how to stay on time." },
  { title: "Transferring a licence", text: "Inheritance and transfer between family members." },
  { title: "Bore endorsement", text: "Adding or changing a weapon on your licence." },
];

export const steps = [
  { title: "Visit with your licence", text: "Bring your valid arms licence and photo ID to our Sector 17 store." },
  { title: "Choose with guidance", text: "We help you compare options that suit your licence, purpose and budget." },
  { title: "Paperwork done right", text: "Every entry and endorsement is completed properly, as the law requires." },
  { title: "Care that continues", text: "Servicing, repairs and advice for as long as you own it." },
];

// Draft copy, to be approved by the client.
export const letter = [
  "For fifty years our family has stood behind this counter in Sector 17. We have seen first purchases, family heirlooms passed down, and customers who now bring their own children.",
  "Our promise has never changed. We will give you honest advice, follow every rule, and look after you long after you leave the store. Do visit us. We would be glad to meet you.",
];

// Only real Google reviews go here.
export const reviews = [
  { quote: "Always a very pleasant experience. Love the place since I was a child.", source: "Customer review on Google" },
];

export const enquiryTopics = [
  "A product in the Gunroom",
  "Servicing or repairs",
  "Licence guidance",
  "Valuation",
  "Something else",
];

export const faqs = [
  { q: "Can I buy a firearm or ammunition online?", a: "No. All firearm and ammunition sales happen in person at our store, only to holders of a valid arms licence. This website is for information and enquiries." },
  { q: "What should I bring when I visit to buy?", a: "Your original arms licence and a photo ID. We will check the licence and complete the required entries before any sale." },
  { q: "Do I need a licence for an air gun?", a: "It depends on the model and its specifications under the Arms Rules. We confirm the requirement for each air gun before you buy." },
  { q: "Can you help with my licence application?", a: "We can explain the process and the documents needed. Licences are issued only by the licensing authority, who decide every application." },
  { q: "Do you service firearms bought elsewhere?", a: "Yes. Bring the firearm with a copy of your valid licence and we will advise on servicing or repair." },
];
