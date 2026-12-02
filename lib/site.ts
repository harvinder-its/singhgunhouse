// All homepage content lives here, so the store's details, products and copy
// can be updated without touching any component.

export const site = {
  name: "Singh Gun House",
  url: "https://www.singhgunhousechd.com",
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
  email: "singhgunhousesec17@gmail.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Singh+Gun+House+Sector+17+Chandigarh",
  mapEmbed:
    "https://www.google.com/maps?q=Singh+Gun+House,+SCO+38-39,+Sector+17A,+Chandigarh&output=embed",
  owner: "Jugraj Singh Mann",
  // TODO: add the store's arms dealer licence number once the client shares it; the row stays hidden until then.
  dealerLicence: "" as string,
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const complianceLine =
  "All firearm and ammunition sales are made in person at our store, only to holders of a valid arms licence, as per the Arms Act, 1959 and the Arms Rules, 2016. We do not sell online.";

export const nav = [
  { label: "Our Story", href: "/our-story/" },
  { label: "The Gunroom", href: "/the-gunroom/" },
  { label: "Services", href: "/services/" },
  { label: "Licence Help", href: "/licence-help/" },
  { label: "Visit", href: "/visit/" },
];

export const trust = [
  { title: "Est. 1975", text: "Five decades in business" },
  { title: "Licensed", text: "Authorised arms dealer" },
  { title: "Google", text: "Read our reviews", href: site.mapsUrl },
  { title: "Sector 17-A", text: "Near Taj Hotel, Chandigarh" },
];

export type Category = {
  n: string;
  name: string;
  slug: string;
  text: string;
  intro: string;
  licence: string;
  guide: string[];
  image?: string;
};

export const categories: Category[] = [
  {
    n: "i.", name: "Pistols & Revolvers", slug: "pistols-revolvers", image: "/images/pistol-display-counter-singh-gun-house.webp",
    text: "For licence holders, with full documentation.",
    intro: "Handguns for holders of a valid arms licence that covers the bore. Every sale is entered on your licence in store.",
    licence: "Arms licence required",
    guide: [
      "Check that your licence covers a handgun and the bore you are considering.",
      "Under the Arms Act, an individual may hold a maximum of two firearms in total.",
      "Ask us about weight, grip and size. Handle the piece in store before you decide.",
    ],
  },
  {
    n: "ii.", name: "Rifles", slug: "rifles", image: "/images/bolt-action-rifles-gun-rack-chandigarh.webp",
    text: "Sporting and target rifles in common bores.",
    intro: "Sporting and target rifles for licence holders, with guidance on bore, action and upkeep.",
    licence: "Arms licence required",
    guide: [
      "Confirm the bore permitted on your licence before you visit.",
      "Bolt action rifles are simple to maintain and a common first choice.",
      "We advise on cleaning and safe storage with every rifle.",
    ],
  },
  {
    n: "iii.", name: "Shotguns", slug: "shotguns", image: "/images/double-barrel-shotguns-gun-rack-chandigarh.webp",
    text: "Single and double barrel, for sport shooting.",
    intro: "Single and double barrel shotguns for licence holders, including the classic 12 bore.",
    licence: "Arms licence required",
    guide: [
      "Single barrel guns are lighter; double barrels offer a second shot and balance.",
      "Fit matters. We help you check stock length and weight in store.",
      "Cartridges are sold only against your licence, within the quantity it allows.",
    ],
  },
  {
    n: "iv.", name: "Air Guns & CO2", slug: "air-guns", image: "/images/pcp-air-rifle-air-pistol-chandigarh.webp",
    text: "Air rifles and pistols for target practice and sport.",
    intro: "Air rifles and air pistols for target practice and sport shooting. We confirm the licence requirement for every model.",
    licence: "Licence requirement confirmed per model",
    guide: [
      "Whether a licence is needed depends on the model and its specifications under the Arms Rules.",
      "Break barrel air rifles are simple and reliable for beginners.",
      "Pellets, targets and safe storage advice are available in store.",
    ],
  },
  {
    n: "v.", name: "Ammunition & Accessories", slug: "ammunition-accessories", image: "/images/ammunition-cartridges-singh-gun-house.webp",
    text: "Cartridges for licence holders, cases and cleaning kits.",
    intro: "Ammunition for licence holders, plus cases, cleaning kits and care products for every firearm.",
    licence: "Ammunition: arms licence required. Accessories: no licence needed",
    guide: [
      "Ammunition is sold only against a valid licence and within the quantity it permits.",
      "Bring your licence for every ammunition purchase.",
      "A good cleaning kit is the simplest way to keep a firearm safe and reliable.",
    ],
  },
  {
    n: "vi.", name: "Antique & Collectable", slug: "antique-collectable", image: "/images/antique-flintlock-pistol-collectable.webp",
    text: "Guidance for collectors and families with heirloom pieces.",
    intro: "Advice for collectors and for families holding inherited firearms, from valuation to lawful transfer.",
    licence: "Depends on the piece and its licence status",
    guide: [
      "An inherited firearm must be held on a valid licence or deposited as the law requires.",
      "We offer honest valuation of antique and heirloom pieces.",
      "See our licence transfer guide if a firearm is passing within the family.",
    ],
  },
];

export type Product = {
  slug: string;
  category: string;
  kind: string;
  name: string;
  specs: [string, string][];
  description: string;
  included: string[];
  image?: string;
  gallery?: string[];
  video?: string;
  inStock?: boolean;
  /** AI-generated illustrative photo, not the actual item in stock */
  representative?: boolean;
};

// Illustrative listings. Replace with the store's confirmed stock list.
export const products: Product[] = [
  {
    slug: "venom-x-pcp-air-pistol", category: "air-guns", kind: "PCP Air Pistol", name: "Venom X PCP Air Pistol",
    specs: [["Calibre", ".177 (4.5 mm)"], ["Power", "PCP, regulated"], ["Magazine", "8 shots"], ["Licence", "Confirmed per model"]],
    description: "A made-in-India pre-charged pneumatic air pistol in a 1911-style frame, supplied in a fitted hard case. Built for target shooting and sport. In stock at our Sector 17 store; ask us for current specifications and price.",
    included: ["Venom X air pistol", "Fitted hard case", "Accessories as supplied by the maker"],
    image: "/images/venom-x-pcp-air-pistol.webp",
    gallery: ["/images/venom-x-pcp-air-pistol-case-logo.webp", "/images/venom-x-pcp-air-pistol-detail.webp", "/images/venom-x-pcp-air-pistol-case-open.webp", "/images/venom-x-pcp-air-pistol-box.webp"],
    video: "/images/venom-x-pcp-air-pistol.mp4",
    inStock: true,
  },
  {
    slug: "double-barrel-shotgun", image: "/images/double-barrel-shotgun-12-bore.webp", representative: true, category: "shotguns", kind: "Shotgun", name: "Double Barrel Shotgun",
    specs: [["Bore", "12 Bore"], ["Action", "Side by side, break action"], ["Licence", "Required"]],
    description: "A classic side by side 12 bore, balanced and dependable for sport shooting. We help you check fit and weight in store.",
    included: ["Shotgun", "Maker's documentation", "Cleaning and care advice"],
  },
  {
    slug: "bolt-action-sporting-rifle", image: "/images/bolt-action-sporting-rifle.webp", representative: true, category: "rifles", kind: "Rifle", name: "Bolt Action Sporting Rifle",
    specs: [["Bore", ".315 Bore"], ["Action", "Bolt action"], ["Licence", "Required"]],
    description: "A straightforward bolt action rifle in a common Indian bore, easy to maintain and well suited to a first rifle.",
    included: ["Rifle", "Maker's documentation", "Cleaning and care advice"],
  },
  {
    slug: "six-shot-revolver", image: "/images/pistols-revolvers-collection.webp", representative: true, category: "pistols-revolvers", kind: "Revolver", name: "Six Shot Revolver",
    specs: [["Bore", ".32 Bore"], ["Action", "Double action"], ["Licence", "Required"]],
    description: "A compact double action revolver in .32 bore, for licence holders whose licence covers a handgun of this bore.",
    included: ["Revolver", "Maker's documentation", "Cleaning and care advice"],
  },
  {
    slug: "break-barrel-air-rifle", image: "/images/break-barrel-air-rifle.webp", representative: true, category: "air-guns", kind: "Air Rifle", name: "Break Barrel Air Rifle",
    specs: [["Calibre", ".177 (4.5 mm)"], ["Use", "Target and sport"], ["Licence", "Confirmed per model"]],
    description: "A simple break barrel air rifle for target practice. We confirm whether this model needs a licence before you buy.",
    included: ["Air rifle", "Maker's documentation", "Safe use advice"],
  },
  {
    slug: "gun-care-cleaning-kit", image: "/images/gun-cleaning-kit-accessories.webp", representative: true, category: "ammunition-accessories", kind: "Accessories", name: "Gun Care & Cleaning Kit",
    specs: [["Fits", "Most common bores"], ["Includes", "Rods, brushes, oil, case"], ["Licence", "Not required"]],
    description: "Everything needed for routine cleaning, in a fitted case. We help you choose the right brushes for your bore.",
    included: ["Cleaning rods", "Bore brushes", "Gun oil", "Carry case"],
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

// TODO: replace with the brands the store actually carries (logo files in /public/brands).
export const brands: { name: string; logo?: string }[] = Array.from({ length: 6 }, () => ({ name: "Brand logo" }));

export const timeline = [
  { year: "1975", text: "The store opens at SCO 38-39, Sector 17-A" },
  { year: "Decades", text: "Serving generations of licence holders and collectors" },
  { year: "Today", text: "Still family run, still by the book" },
];

export const services = [
  {
    title: "Servicing & Cleaning",
    text: "Thorough cleaning, lubrication and inspection to keep your firearm safe and reliable.",
    points: ["Strip, clean and lubricate", "Inspection of action and barrel", "Advice on storage and care"],
  },
  {
    title: "Repairs",
    text: "Careful repair and part replacement, carried out as the rules require.",
    points: ["Assessment before any work", "Genuine parts where available", "Work recorded as required"],
  },
  {
    title: "Valuation",
    text: "An honest assessment of firearms, including antique and inherited pieces.",
    points: ["Condition and originality check", "Fair market guidance", "Advice on lawful sale or transfer"],
  },
  {
    title: "Safe Custody",
    text: "Secure deposit of licensed firearms when you need it, with proper records.",
    points: ["Deposit against your licence", "Recorded receipt and return", "For travel, elections or any period you need"],
  },
];

export const serviceSteps = [
  { title: "Bring it in", text: "Visit with the firearm and a copy of your valid licence." },
  { title: "We assess", text: "We inspect it and explain what is needed, and the time it will take." },
  { title: "Collect", text: "Collect it in person with your licence once the work is done." },
];

export type Guide = {
  slug: string;
  title: string;
  text: string;
  who: string;
  steps: string[];
  documents: string[];
  help: string;
};

// Plain-language guidance. Licensing authority requirements can change: review before publishing.
export const guidesUpdated = "30 November 2026";
export const licensingOffice =
  "In Chandigarh, applications are handled by the Arms Licensing branch at the office of the Deputy Commissioner, Sector 17.";

export const guides: Guide[] = [
  {
    slug: "new-licence",
    title: "Applying for a new licence",
    text: "Eligibility, documents and what to expect.",
    who: "Adults applying for their first arms licence, for self protection, sport or crop protection.",
    steps: [
      "Decide the type of firearm you need and the reason for it. The reason must be genuine and is assessed by the authority.",
      "Fill in the application form for a new arms licence, as prescribed under the Arms Rules, 2016.",
      "Submit it with your documents to the licensing authority. " + "In Chandigarh, this is the Arms Licensing branch at the Deputy Commissioner's office.",
      "Police verification of your antecedents and address is carried out by the authority.",
      "The authority decides the application. If granted, your licence carries a Unique Identification Number (UIN).",
      "Once you hold the licence, visit us to choose your firearm within the bore and type it permits.",
    ],
    documents: [
      "Completed application form",
      "Proof of identity",
      "Proof of address",
      "Proof of age",
      "Recent passport size photographs",
      "Supporting documents for your stated need, where applicable",
      "Any other document the authority asks for",
    ],
    help: "We can explain the form, the documents and what to expect at each stage. We do not submit applications or influence decisions.",
  },
  {
    slug: "renewal",
    title: "Renewing your licence",
    text: "When to renew and how to stay on time.",
    who: "Licence holders whose licence is nearing its expiry date.",
    steps: [
      "Check the expiry date on your licence. Under the Arms Act as amended in 2019, a licence is valid for five years.",
      "Apply for renewal at least 60 days before expiry, as required by Rule 24 of the Arms Rules, 2016.",
      "Submit the renewal form and documents to the licensing authority.",
      "The authority may ask you to produce the firearm for inspection.",
      "Keep the renewed licence with the firearm at all times.",
    ],
    documents: [
      "Renewal application form",
      "Original arms licence",
      "Proof of address, if changed",
      "Recent photographs",
      "The firearm, if the authority asks for inspection",
    ],
    help: "Bring your licence to the store and we will help you check the dates and the documents you will need.",
  },
  {
    slug: "transfer",
    title: "Transferring a licence",
    text: "Inheritance and transfer between family members.",
    who: "Families where a licensed firearm is passing to a legal heir, or between licence holders.",
    steps: [
      "Speak to the licensing authority before any firearm changes hands.",
      "For inheritance, the heir applies for a licence for the firearm, with consent from other legal heirs.",
      "Until a licence is granted, the firearm must be lawfully held or deposited as the authority directs.",
      "Remember the overall limit of two firearms per individual under the Arms Act.",
    ],
    documents: [
      "Application to the licensing authority",
      "Copy of the existing licence",
      "Proof of relationship and, for inheritance, the death certificate",
      "Affidavits or consent from other legal heirs, where required",
      "Identity and address proof of the applicant",
    ],
    help: "We can value the firearm, explain the process and, where needed, keep it in safe custody during the transfer.",
  },
  {
    slug: "bore-endorsement",
    title: "Bore endorsement",
    text: "Adding or changing a weapon on your licence.",
    who: "Licence holders who wish to add a firearm or change the bore entered on their licence.",
    steps: [
      "Check how many firearms are already on your licence. The limit is two per individual.",
      "Apply to the licensing authority for the change or addition.",
      "Once endorsed, purchase the firearm and have it entered on your licence at the time of sale.",
    ],
    documents: ["Application to the licensing authority", "Original arms licence", "Identity and address proof"],
    help: "We confirm what your licence currently allows and explain the next step before you buy.",
  },
  {
    slug: "documents-checklist",
    title: "Documents checklist",
    text: "A quick list to keep ready before you visit.",
    who: "Anyone buying, servicing or depositing a firearm, or applying to the licensing authority.",
    steps: [
      "For a purchase at our store: bring your original licence and photo ID.",
      "For servicing or repair: bring the firearm and a copy of your licence.",
      "For safe custody: bring the firearm and your original licence.",
      "For licence applications: keep identity, address and age proof and photographs ready.",
    ],
    documents: ["Original arms licence", "Photo ID", "Proof of address", "Recent photographs"],
    help: "If you are unsure what to bring, call us before your visit.",
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);

// Short, factual answers for the Licence Help Centre.
export const licenceFaqs = [
  { q: "How long is an arms licence valid?", a: "Under the Arms Act as amended in 2019, a licence is valid for five years from the date it is granted or renewed." },
  { q: "How many firearms can one person hold?", a: "An individual may hold a maximum of two firearms, including those received by inheritance." },
  { q: "When should I apply for renewal?", a: "At least 60 days before the licence expires, as required by Rule 24 of the Arms Rules, 2016." },
  { q: "Do you issue licences?", a: "No. Licences are issued only by the licensing authority. We explain the process and help you prepare." },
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

export const principles = [
  { title: "By the book", text: "Every sale, entry and endorsement is done exactly as the law requires. No shortcuts." },
  { title: "Honest advice", text: "We recommend what suits your licence, purpose and budget, and say so when something does not." },
  { title: "Lifelong care", text: "Servicing, repairs and guidance for as long as you own the firearm." },
];

export const visitTips = [
  { k: "Parking", v: "Public parking is available in the Sector 17 parking areas nearby." },
  { k: "Landmark", v: "We are in Sector 17-A, near the Taj Hotel." },
  { k: "From Mohali & Panchkula", v: "Sector 17 sits at the centre of the Tricity, a short drive from Mohali and Panchkula." },
  { k: "Call ahead", v: "For a licence question or a valuation, call before you visit so we can give you time." },
];

export const collections = [
  { title: "Sporting Shotguns", slug: "shotguns", text: "Single and double barrel, including the classic 12 bore." },
  { title: "Rifles", slug: "rifles", text: "Sporting and target rifles in common bores." },
  { title: "Pistols & Revolvers", slug: "pistols-revolvers", text: "For licence holders whose licence covers a handgun." },
  { title: "Air Guns & Target", slug: "air-guns", text: "Air rifles and pistols for practice and sport." },
  { title: "Heirloom & Antique", slug: "antique-collectable", text: "Valuation and guidance for family pieces." },
];

export const complianceFacts = [
  { k: "The law", v: "We operate under the Arms Act, 1959 and the Arms Rules, 2016, as a licensed arms and ammunition dealer in U.T. Chandigarh." },
  { k: "What we sell", v: "Only arms and ammunition permitted for civilian licence holders. We do not deal in prohibited arms." },
  { k: "Who can buy", v: "Holders of a valid arms licence, with the matching bore endorsed, on producing the original licence and photo ID." },
  { k: "How you buy", v: "There is no online checkout. Every sale is completed in person at our store in Sector 17-A." },
];
