// All homepage content lives here, so the store's details, products and copy
// can be updated without touching any component.

export const site = {
  name: "Singh Gun House",
  url: "https://www.singhgunhousechd.com",
  namePa: "ਸਿੰਘ ਗੰਨ ਹਾਊਸ",
  founded: 1975,
  address: {
    line1: "SCO 38-39, Sector 17-A",
    landmark: "Near Jagat Theatre",
    city: "Chandigarh",
    pin: "160017",
  },
  hours: {
    short: "Mon to Sat, 10 AM to 6 PM",
    long: "Monday to Saturday, 10 AM to 6 PM",
    closed: "Sunday closed",
  },
  phone: { display: "+91 93161 14971", tel: "+919316114971" },
  landline: { display: "0172-2707542", tel: "+911722707542" },
  // TODO: confirm the store's WhatsApp number with the client.
  whatsapp: "919316114971",
  email: "singhgunhousesec17@gmail.com",
  mapsUrl:
    "https://www.google.com/maps?cid=11454026165039389158",
  social: [
    { label: "Facebook", href: "https://www.facebook.com/singhgunhousechd" },
    { label: "Instagram", href: "https://www.instagram.com/singhgunhousechd/" },
    { label: "YouTube", href: "https://www.youtube.com/@singhgunhousechd" },
    { label: "Pinterest", href: "https://www.pinterest.com/singhgunhousechd/" },
  ],
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500!2d76.78473!3d30.7434!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed74b100e78d%3A0x9ef4e01c6f33d9e6!2sSingh%20Gun%20House!5e0!3m2!1sen!2sin!4v1797321684148!5m2!1sen!2sin",
  owner: "Jugraj Singh Mann",
  dealerLicence: "No. 07/CH/2017 (Form VIII), UIN 06211DELR511012019, valid up to 31 December 2030. Issued by the Additional Secretary (Home), Chandigarh Administration." as string,
  licence: { number: "07/CH/2017", uin: "06211DELR511012019", validUntil: "2030-12-31", form: "Form VIII" },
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
  { title: "Sector 17-A", text: "Near Jagat Theatre, Chandigarh" },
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
  seoTitle?: string;
  faqs?: { q: string; a: string }[];
  reading?: { label: string; href: string }[];
  sections?: { h: string; p: string[] }[];
};

export const categories: Category[] = [
  {
    n: "i.", name: "Pistols & Revolvers", slug: "pistols-revolvers", image: "/images/pistol-display-counter-singh-gun-house.webp",
    text: "For licence holders, with full documentation.",
    intro: "Handguns for holders of a valid arms licence that covers the bore. Every sale is entered on your licence in store.",
    licence: "Arms licence required",
    seoTitle: "Pistols & Revolvers in Chandigarh for Licence Holders",
    faqs: [
      { q: "Can I buy a pistol or revolver without a licence?", a: "No. You need a valid arms licence that covers a handgun and the bore of the piece. The sale is entered on your licence in store." },
      { q: "How many firearms can one person hold?", a: "Under the Arms Act, as amended in 2019, an individual may hold a maximum of two firearms in total." },
      { q: "Do you sell handguns online?", a: "No. Every sale is completed in person at our Sector 17 store, after we check your original licence and photo ID." },
    ],
    reading: [{ label: "Applying for a new arms licence", href: "/licence-help/new-licence/" }, { label: "Arms licence in Punjab", href: "/licence-help/punjab-arms-licence/" }, { label: "Arms licence in Haryana and Panchkula", href: "/licence-help/haryana-panchkula-arms-licence/" }, { label: "Adding a bore to your licence", href: "/licence-help/bore-endorsement/" }, { label: "Winter care for firearms", href: "/blog/winter-care-for-firearms-chandigarh/" }, { label: "Is a Punjab arms licence valid in Chandigarh?", href: "/blog/punjab-arms-licence-valid-in-chandigarh/" }, { label: "Safe custody of firearms in Chandigarh", href: "/blog/safe-custody-of-firearms-in-chandigarh/" }],
    sections: [{ h: "Pistol or revolver: what is the difference?", p: ["A revolver holds its cartridges in a rotating cylinder. It has fewer moving parts, is simple to load and check, and many first-time owners find it easy to live with.", "A pistol feeds from a magazine in the grip. It is usually slimmer and holds more rounds, but it needs more care with cleaning and magazine handling. We let you handle both in store so you can judge weight, grip and trigger for yourself."] }, { h: "What to check before you buy a handgun", p: ["Your licence must cover a handgun and the exact bore of the piece. Under the Arms Act, as amended in 2019, one person may hold at most two firearms in total, so check how many are already entered on your licence.", "After the sale, the firearm is entered on your licence. Keep the purchase papers with your licence book, as the licensing authority may ask to see them."] }, { h: "Carrying and storing a handgun", p: ["You may carry the firearm only within the area written on your licence. A Punjab licence, for example, does not cover Chandigarh unless its area has been extended. At home, keep the handgun and its ammunition locked and apart, out of reach of children. If you are travelling for a long time, ask us about safe custody at our store."] }],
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
    seoTitle: "Rifles in Chandigarh: Bolt Action & Sporting",
    faqs: [
      { q: "What licence do I need to buy a rifle?", a: "A valid arms licence that covers a rifle of that bore. If your licence does not, ask the licensing authority about a bore endorsement first." },
      { q: "What makes a good first rifle?", a: "A bolt action rifle in a common bore is simple to maintain and a common first choice. We help you compare actions and weight in store." },
      { q: "Do you advise on rifle care?", a: "Yes. We explain cleaning, storage and servicing with every rifle we sell." },
    ],
    reading: [{ label: "Applying for a new arms licence", href: "/licence-help/new-licence/" }, { label: "Arms licence in Punjab", href: "/licence-help/punjab-arms-licence/" }, { label: "Arms licence in Haryana and Panchkula", href: "/licence-help/haryana-panchkula-arms-licence/" }, { label: "Adding a bore to your licence", href: "/licence-help/bore-endorsement/" }, { label: "Winter care for firearms", href: "/blog/winter-care-for-firearms-chandigarh/" }, { label: "Shooting ranges in Chandigarh, Mohali and Panchkula", href: "/blog/shooting-ranges-in-chandigarh-mohali-panchkula/" }, { label: "Mohali's Phase 6 shooting range", href: "/blog/mohali-phase-6-shooting-range-tricity-hub-2026/" }, { label: "Caring for a firearm after the range", href: "/blog/caring-for-a-firearm-after-the-range/" }],
    sections: [{ h: "Choosing a sporting or target rifle", p: ["Most civilian rifles in India are bolt action or single shot. A bolt action rifle is simple, accurate and easy to maintain, which is why it is the usual first choice. Smaller bores are popular for target practice, while larger sporting bores such as .315 suit holders who want a traditional sporting rifle.", "Weight and length matter as much as bore. A rifle that fits you is easier to shoot well, so we check stock length and balance with you in store."] }, { h: "Your licence and the bore", p: ["The bore of the rifle must match what your licence allows. If it does not, apply to your licensing authority for a bore endorsement before you buy. Our bore endorsement guide explains the usual steps."] }, { h: "Where to shoot and how to care for it", p: ["The Tricity has a full range at Phase 6, Mohali, along with clubs for rifle shooting. After every session, clean the bore and oil the action, especially in the humid monsoon months. Our workshop services rifles of every common bore if you want a full strip and check."] }],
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
    seoTitle: "Shotguns in Chandigarh: Double & Single Barrel",
    faqs: [
      { q: "Which shotgun bore is the usual choice?", a: "12 bore is the classic choice for sport shooting such as trap and skeet. We help you check fit and weight before you decide." },
      { q: "Single or double barrel?", a: "A single barrel is lighter and simpler. A double barrel gives a second shot and better balance for many shooters." },
      { q: "Can I buy shotgun cartridges with my licence?", a: "Yes, within the quantity your licence permits. Bring the original licence for every purchase." },
    ],
    reading: [{ label: "Applying for a new arms licence", href: "/licence-help/new-licence/" }, { label: "Arms licence in Punjab", href: "/licence-help/punjab-arms-licence/" }, { label: "Arms licence in Haryana and Panchkula", href: "/licence-help/haryana-panchkula-arms-licence/" }, { label: "Adding a bore to your licence", href: "/licence-help/bore-endorsement/" }, { label: "Winter care for firearms", href: "/blog/winter-care-for-firearms-chandigarh/" }, { label: "Skeet vs trap: a beginner's guide", href: "/blog/skeet-vs-trap-beginners-guide-tricity/" }, { label: "Caring for a firearm after the range", href: "/blog/caring-for-a-firearm-after-the-range/" }],
    sections: [{ h: "Single barrel, double barrel, side by side or over and under", p: ["A single barrel shotgun is light, simple and affordable. A double barrel gives you a second shot. Side by side doubles are the classic Indian sporting gun, while over and under doubles have a single sighting plane that many trap and skeet shooters prefer.", "The 12 bore is the standard choice for sport shooting. Its cartridges are the easiest to find and it suits both trap and skeet."] }, { h: "Why gun fit matters", p: ["A shotgun is pointed rather than aimed, so the gun has to fit you. Stock length, drop and weight decide where the pattern lands. We help you mount a few guns in store so you can feel the difference before you decide."] }, { h: "Cartridges and care", p: ["Shotgun cartridges are sold only against your licence and within the quantity it permits, so bring the original licence each time. Clean the barrels after every session and store the gun broken open in a dry cabinet. We service and repair shotguns at our Sector 17 workshop."] }],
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
    seoTitle: "Air Rifles & Air Pistols in Chandigarh",
    faqs: [
      { q: "Do I need a licence for an air rifle?", a: "Not for air guns up to 20 joules of muzzle energy and .177 (4.5 mm) bore. Above either limit, an arms licence is required." },
      { q: "Which air gun is used for 10m shooting?", a: "10m air rifle and air pistol events use .177 match air guns. A coach or club can help you choose before you buy." },
      { q: "Do you stock pellets and targets?", a: "Yes. Pellets and targets are available in store, along with advice on safe storage." },
      { q: "Do you service and repair air guns?", a: "Yes. We service spring, CO2 and PCP air rifles and air pistols at our Sector 17 store. See our air gun servicing page." },
    ],
    reading: [{ label: "Air gun licence rules in India", href: "/licence-help/air-gun-licence-rules/" }, { label: "Air gun servicing in Chandigarh", href: "/services/air-gun-servicing/" }, { label: "Mohali's Phase 6 shooting range", href: "/blog/mohali-phase-6-shooting-range-tricity-hub-2026/" }, { label: "Getting started in sport shooting in the Tricity", href: "/blog/getting-started-in-sport-shooting-in-the-tricity/" }],
    sections: [{ h: "Spring, CO2 or PCP: which air gun suits you?", p: ["A spring or break barrel air rifle is cocked by bending the barrel. It is simple, needs no gas or pump and is a good way to start target practice.", "A CO2 air gun runs on small gas capsules, so it is quick to shoot but its power changes with temperature. A PCP (pre-charged pneumatic) air gun is filled with air from a pump or cylinder. It is the most consistent and is used in serious target shooting. The Venom X PCP air pistol in our Gunroom is one example."] }, { h: "When does an air gun need a licence?", p: ["Air guns of .177 (4.5 mm) bore or smaller and up to 20 joules of muzzle energy need no arms licence under the Arms Rules, 2016. Above either limit, an arms licence is required. We confirm the figures for every model before you buy, and our air gun licence guide explains the rule in detail."] }, { h: "Pellets, targets and servicing", p: ["Use good pellets in the right calibre. Cheap or damaged pellets hurt accuracy and can harm the barrel. Spring, CO2 and PCP guns all need servicing over time, from seals to springs, and our workshop handles all three."] }],
    guide: [
      "Air guns up to 20 joules and .177 bore need no arms licence; above either limit, a licence is required.",
      "Break barrel air rifles are simple and reliable for beginners.",
      "Pellets, targets and safe storage advice are available in store.",
    ],
  },
  {
    n: "v.", name: "Ammunition & Accessories", slug: "ammunition-accessories", image: "/images/ammunition-cartridges-singh-gun-house.webp",
    text: "Cartridges for licence holders, cases and cleaning kits.",
    intro: "Ammunition for licence holders, plus cases, cleaning kits and care products for every firearm.",
    licence: "Ammunition: arms licence required. Accessories: no licence needed",
    seoTitle: "Ammunition, Cartridges & Gun Care in Chandigarh",
    faqs: [
      { q: "Can I buy ammunition without my licence?", a: "No. Ammunition is sold only against a valid licence, for the bore it covers and within the quantity it permits." },
      { q: "Do accessories need a licence?", a: "No. Cleaning kits, cases and care products can be bought without an arms licence." },
      { q: "What should a basic cleaning kit include?", a: "Rods, bore brushes that match your bore, gun oil and patches. We help you pick the right brushes." },
    ],
    reading: [{ label: "Caring for a firearm after the range", href: "/blog/caring-for-a-firearm-after-the-range/" }, { label: "Winter care for firearms", href: "/blog/winter-care-for-firearms-chandigarh/" }, { label: "Safe custody of firearms in Chandigarh", href: "/blog/safe-custody-of-firearms-in-chandigarh/" }],
    sections: [{ h: "Buying ammunition as a licence holder", p: ["Ammunition is sold only against a valid licence, only for the bore it covers and only within the quantity it permits. Bring the original licence for every purchase. Store cartridges in a dry, locked place, away from the firearm and out of reach of children."] }, { h: "Accessories that need no licence", p: ["Cleaning kits, rods, bore brushes, oils, cases and storage products can be bought without an arms licence. A basic kit should include a rod, a bore brush that matches your bore, patches and a good gun oil. We help you pick brushes in the right size, since a wrong size cleans badly or gets stuck."] }, { h: "Simple care keeps a firearm safe", p: ["Most faults we see in the workshop start with neglect: rust in the bore, gummed oil in the action or a dirty chamber. A few minutes of cleaning after each session prevents most of them. In the humid months, check stored firearms every few weeks."] }],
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
    seoTitle: "Antique & Heirloom Firearms: Valuation & Transfer",
    faqs: [
      { q: "What should I do with an inherited firearm?", a: "It must be held on a valid licence or deposited as the law requires. Read our transfer guide, then speak to the licensing authority." },
      { q: "Do you value antique pieces?", a: "Yes. We offer honest valuation of antique and heirloom firearms at our store." },
      { q: "Can an inherited licence be transferred?", a: "Transfer within the family is possible in some cases, subject to the licensing authority. Our transfer guide explains the usual steps." },
    ],
    reading: [{ label: "Transferring a licence", href: "/licence-help/transfer/" }, { label: "Documents checklist", href: "/licence-help/documents-checklist/" }, { label: "Safe custody of firearms in Chandigarh", href: "/blog/safe-custody-of-firearms-in-chandigarh/" }],
    sections: [{ h: "Inherited firearms: what the law expects", p: ["When a licence holder dies, the firearm cannot simply stay in the cupboard. Under Section 21 of the Arms Act, a firearm that a person is no longer entitled to hold must be deposited with the nearest police station or with a licensed dealer. A family member can then apply to hold it on their own licence.", "We accept firearms for safe custody at our Sector 17 store, with full records, while the family decides what to do."] }, { h: "Valuing an heirloom", p: ["Value depends on maker, age, condition, originality and paperwork. A well kept piece with its original parts and a clear licence history is worth more than a restored one. We give an honest valuation in store, whether you plan to keep, transfer or sell."] }, { h: "Keeping or passing it on", p: ["If the piece is staying in the family, the transfer has to go through the licensing authority. Our licence transfer guide and documents checklist explain the usual steps. If you decide to sell, the sale must also go through a licensed dealer or another licence holder, with the authority's permission."] }],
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
    title: "Air Gun Servicing",
    text: "Servicing and repair of air rifles and air pistols, from spring and CO2 models to PCP.",
    points: ["Check-up, cleaning and lubrication", "Seal and power checks", "Repairs where parts are available"],
    href: "/services/air-gun-servicing/",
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
  /** Optional richer content for search: page title, meta description, lead paragraph, sections, FAQs, official links. */
  seoTitle?: string;
  description?: string;
  lead?: string;
  sections?: { h: string; p: string[] }[];
  faqs?: { q: string; a: string }[];
  links?: { label: string; href: string; note: string }[];
  reading?: { label: string; href: string }[];
  stepsHeading?: string;
  table?: { title: string; head: string[]; rows: string[][] };
  steps: string[];
  documents: string[];
  help: string;
};

// Plain-language guidance. Licensing authority requirements can change: review before publishing.
export const guidesUpdated = "4 December 2026";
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
      "Check you are eligible. A licence cannot be granted to anyone under 21 years of age.",
      "Fill in Form A-1, the application for a new arms licence under the Arms Rules, 2016. Many authorities now take it online on the NDAL-ALIS portal.",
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
    stepsHeading: "How do you apply for a new arms licence?",
    table: {
      title: "Where to apply in the Tricity",
      head: ["You live in", "Licensing authority", "How to apply"],
      rows: [
        ["Chandigarh", "Deputy Commissioner (Arms Licensing branch), Sector 17", "At the DC office; online services on NDAL-ALIS"],
        ["Mohali (SAS Nagar)", "District Magistrate (Deputy Commissioner), SAS Nagar", "Online or through a Sewa Kendra"],
        ["Panchkula", "Commissioner of Police, Panchkula", "Online on Saral Haryana"],
      ],
    },
    faqs: [
      { q: "What is the minimum age for an arms licence?", a: "21 years. Under Section 9 of the Arms Act, a licence cannot be granted to anyone under 21." },
      { q: "How many firearms can one person hold?", a: "A maximum of two firearms, under the Arms Act as amended in 2019." },
      { q: "How long is a new arms licence valid?", a: "Five years from the date it is granted." },
      { q: "Where do Chandigarh residents apply?", a: "To the Deputy Commissioner's Arms Licensing branch in Sector 17. Mohali residents apply in SAS Nagar and Panchkula residents on Saral Haryana." },
      { q: "Can Singh Gun House get me a licence?", a: "No. Only the licensing authority grants licences. We explain the process and sell only to valid licence holders." },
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
    reading: [{ label: "Arms licence renewal checklist", href: "/blog/arms-licence-renewal-checklist-chandigarh-mohali-panchkula/" }, { label: "How to check your licence status", href: "/licence-help/check-licence-status/" }],
    stepsHeading: "How do you renew an arms licence?",
    faqs: [
      { q: "How long is an arms licence valid?", a: "Five years from the date it is granted or renewed, under the Arms Act as amended in 2019." },
      { q: "When should I apply to renew my licence?", a: "Before it expires. Apply early, because police verification and processing can take time." },
      { q: "Can I renew my arms licence online?", a: "Many licensing authorities accept renewals on the NDAL-ALIS portal. In Haryana, renewals are applied for on Saral Haryana." },
      { q: "Can I keep my firearm if the licence has expired?", a: "No. Renew in time, or deposit the firearm at the nearest police station or with a licensed dealer until the licence is renewed." },
      { q: "Where do Chandigarh residents renew?", a: "At the Arms Licensing branch of the Deputy Commissioner's office in Sector 17, Chandigarh." },
    ],
    help: "Bring your licence to the store and we will help you check the dates and the documents you will need.",
  },
  {
    slug: "check-licence-status",
    title: "Checking your licence application status",
    seoTitle: "How to Check Arms Licence Status Online",
    description: "Check your arms licence application status online on NDAL-ALIS, Punjab eSewa or Saral Haryana. A plain guide for Chandigarh, Mohali and Panchkula.",
    text: "Track a new, renewal or endorsement application online.",
    who: "Anyone in Chandigarh, Mohali or Panchkula who has applied for a new arms licence, a renewal or another licence service and wants to know where it stands.",
    lead: "You can check the status of an arms licence application online. Most applications are now filed on the national NDAL-ALIS portal of the Ministry of Home Affairs, where the status can be tracked with your application number. In Haryana, including Panchkula, arms licence services run on the Saral Haryana portal, which has its own tracking page. Keep your application or registration number ready before you start.",
    steps: [
      "Find your application or registration number. It is on the acknowledgement you received when you applied.",
      "Open the portal you applied on: NDAL-ALIS for most applications, or Saral Haryana if you applied in Haryana.",
      "Sign in with the account you used to apply, or use the portal's status or tracking option.",
      "Read the current stage. Typical stages are submitted, under police verification, under process with the licensing authority, and decided.",
      "If the application has not moved for a long time, contact the licensing authority's arms branch with your application number.",
      "Once the licence is granted, check that the Unique Identification Number (UIN) and your details are correct.",
    ],
    sections: [
      {
        h: "Which portal shows my status?",
        p: [
          "NDAL-ALIS (National Database of Arms Licences, Arms Licence Issuance System) is the Ministry of Home Affairs portal for individual arms licence services: new licences, renewals, endorsement of firearms and other changes. Applications made on it can be tracked on it.",
          "In Punjab, arms licence services are also offered through the state's eSewa system and Sewa Kendras. In Haryana, the arms licence services were moved to the Saral Haryana portal, and Saral has its own tracking feature. In Chandigarh, applications are handled by the Arms Licensing branch at the Deputy Commissioner's office in Sector 17.",
        ],
      },
      {
        h: "Why does verification take time?",
        p: [
          "Every application goes through police verification of your antecedents and address before the licensing authority decides it. The authority may also call you for a personal appearance. The time this takes varies by district and by the number of applications pending.",
        ],
      },
      {
        h: "Is there a way to check an existing licence?",
        p: [
          "Every licence issued or renewed after the national database was introduced carries a Unique Identification Number (UIN). If your old licence has no UIN, ask the licensing authority how to get it entered on NDAL, as it is needed for most services now.",
        ],
      },
    ],
    documents: [
      "Application or registration number",
      "Login details for the portal you applied on",
      "Copy of the acknowledgement slip",
      "Your licence number or UIN, for services on an existing licence",
    ],
    faqs: [
      { q: "Can I check my arms licence status online?", a: "Yes. Applications made on the NDAL-ALIS portal can be tracked there with your application number. Applications made on Saral Haryana can be tracked on Saral's tracking page." },
      { q: "What is a UIN on an arms licence?", a: "The Unique Identification Number is the number given to a licence on the National Database of Arms Licences. It is used for renewals, endorsements and other licence services." },
      { q: "Can Singh Gun House check my status for me?", a: "No. Only you and the licensing authority can see your application. We can explain what a stage means and what usually comes next." },
      { q: "How long does police verification take?", a: "There is no fixed time. It depends on the district and the number of applications pending." },
      { q: "What can I do if my application is rejected?", a: "Ask the licensing authority for the reasons. Under Section 18 of the Arms Act, you can appeal against the decision." },
    ],
    links: [
      { label: "NDAL-ALIS (Ministry of Home Affairs)", href: "https://ndal-alis.gov.in/armslicence/", note: "Apply, renew and track individual arms licence services." },
      { label: "Saral Haryana", href: "https://saralharyana.gov.in/", note: "Arms licence services for Haryana, including Panchkula." },
    ],
    stepsHeading: "How do you check your licence status online?",
    table: {
      title: "Where to check your status in the Tricity",
      head: ["Where you applied", "Where to check", "What you need"],
      rows: [
        ["Chandigarh", "NDAL-ALIS for online applications, or the Arms Licensing branch, DC office, Sector 17", "Application number"],
        ["Mohali and the rest of Punjab", "NDAL-ALIS, or the Sewa Kendra where you applied", "Application number"],
        ["Panchkula and the rest of Haryana", "Saral Haryana tracking page", "Saral application ID"],
      ],
    },
    help: "Bring your acknowledgement slip to the store and we will explain where your application is and what usually comes next. We cannot see or influence your application.",
  },
  {
    slug: "punjab-arms-licence",
    title: "Arms licence in Punjab",
    seoTitle: "Arms Licence in Punjab: Process, Documents, Age",
    description: "How to apply for an arms licence in Punjab, including Mohali: who decides it, the minimum age, documents, fees and the online services.",
    text: "Process, age, documents and fees for Mohali and the rest of Punjab.",
    who: "Residents of Punjab, including Mohali (SAS Nagar), Kharar, Zirakpur and Kurali, applying for a new arms licence or a service on an existing one.",
    lead: "An arms licence in Punjab is granted under the Arms Act, 1959 and the Arms Rules, 2016, the same central law that applies across India. The application goes to the licensing authority for your district, usually the District Magistrate (Deputy Commissioner), or the Commissioner of Police in a commissionerate city. Punjab offers arms licence services online and through Sewa Kendras, and every licence is entered on the national database with a UIN.",
    steps: [
      "Decide the type of firearm and your reason for it. Form II, III and IV are the licence forms for individuals; the authority assesses the reason you give.",
      "Apply to the licensing authority for your district, online or through a Sewa Kendra. Mohali residents apply in SAS Nagar district.",
      "Upload or submit your documents and pay the fee shown at the time of applying.",
      "Police verification of your antecedents and address is carried out.",
      "The licensing authority decides the application. If granted, the licence is issued with a UIN on the national database.",
      "Buy your firearm from a licensed dealer within the bore and type your licence allows, and have it entered on the licence.",
    ],
    sections: [
      {
        h: "What is the minimum age for an arms licence in Punjab?",
        p: [
          "Under Section 9 of the Arms Act, a licence cannot be granted to a person who has not completed 21 years of age. Younger shooters can train and compete under the supervision of a licence holder or a recognised club, as the Act allows.",
        ],
      },
      {
        h: "What is the fee for an arms licence in Punjab?",
        p: [
          "Licence fees are set by Schedule IV of the Arms Rules, 2016 and differ by licence form and service. The exact fee is shown on the portal or at the Sewa Kendra when you apply, so check it there rather than relying on a figure from an old website.",
        ],
      },
      {
        h: "Which services can you apply for on an existing licence?",
        p: [
          "Punjab has brought many arms licence services online, including renewal, addition or deletion of a weapon, change of address, permission to sell or transfer, and cancellation. If your address has changed, apply for the change of address first, as other services depend on it.",
        ],
      },
    ],
    documents: [
      "Completed application form (Form A-1 for a new licence)",
      "Proof of identity",
      "Proof of address in the district",
      "Proof of age",
      "Recent passport size photographs",
      "Documents supporting your reason for the licence",
      "Any other document the licensing authority asks for",
    ],
    faqs: [
      { q: "What is the minimum age for an arms licence in Punjab?", a: "21 years. The Arms Act does not allow a licence to be granted to anyone under 21." },
      { q: "Where do Mohali residents apply?", a: "To the licensing authority of SAS Nagar (Mohali) district, online or through a Sewa Kendra." },
      { q: "What is the fee for a gun licence in Punjab?", a: "Fees are set by Schedule IV of the Arms Rules, 2016 and depend on the licence form and service. The current amount is shown when you apply." },
      { q: "How long is the licence valid?", a: "Five years from the date it is granted or renewed, under the Arms Act as amended in 2019." },
      { q: "Can I apply for a Punjab arms licence online?", a: "Yes. Punjab offers arms licence services online and through Sewa Kendras." },
    ],
    links: [
      { label: "NDAL-ALIS (Ministry of Home Affairs)", href: "https://ndal-alis.gov.in/armslicence/", note: "National portal for individual arms licence services." },
      { label: "Punjab Government services", href: "https://punjab.gov.in/", note: "State services and application forms, including arms licence services." },
    ],
    reading: [{ label: "Depositing weapons for the Punjab election 2027", href: "/blog/deposit-licensed-weapons-punjab-election-2027/" }, { label: "Is a Punjab arms licence valid in Chandigarh?", href: "/blog/punjab-arms-licence-valid-in-chandigarh/" }, { label: "Mohali Phase 6 shooting range", href: "/blog/mohali-phase-6-shooting-range-tricity-hub-2026/" }, { label: "Arms licence renewal checklist", href: "/blog/arms-licence-renewal-checklist-chandigarh-mohali-panchkula/" }],
    stepsHeading: "How do you apply for an arms licence in Punjab?",
    help: "Mohali and Punjab licence holders are welcome at our Sector 17 store. We check what your licence allows before any purchase and explain the paperwork for each service.",
  },
  {
    slug: "haryana-panchkula-arms-licence",
    title: "Arms licence in Haryana and Panchkula",
    seoTitle: "Arms Licence in Haryana & Panchkula: Saral Portal Guide",
    description: "Applying for an arms licence in Panchkula or elsewhere in Haryana: the Saral portal, Parivar Pehchan Patra, training, documents and tracking.",
    text: "The Saral portal, training and documents for Panchkula residents.",
    who: "Residents of Panchkula and the rest of Haryana applying for a new arms licence, a renewal or another licence service.",
    lead: "In Haryana, arms licence services are applied for online on the Saral Haryana portal. The services are linked with the Parivar Pehchan Patra (family ID), and the state requires applicants for a new licence to complete arms training. Panchkula has a police commissionerate, so the licensing authority there is the Commissioner of Police. Applications can be tracked on Saral.",
    steps: [
      "Register on the Saral Haryana portal and keep your Parivar Pehchan Patra (PPP) details ready.",
      "Choose the arms licence service you need: a new licence, renewal, addition of a weapon or another service.",
      "Complete the arms training the state requires for a new licence, through the training option offered for it.",
      "Fill in the form, upload documents and pay the fee online.",
      "Police verification is carried out and the licensing authority decides the application.",
      "Track the application on Saral. Once the licence is granted, buy only within the bore and type it allows.",
    ],
    sections: [
      {
        h: "Who decides the application?",
        p: [
          "In Haryana districts with a police commissionerate, such as Panchkula, the Commissioner of Police is the licensing authority. In other districts it is the District Magistrate. The central Arms Act and Arms Rules apply in every case.",
        ],
      },
      {
        h: "Is arms training required in Haryana?",
        p: [
          "Haryana requires applicants for a new arms licence to complete training in the safe handling of firearms. The training can be booked online, and the certificate forms part of the application.",
        ],
      },
      {
        h: "Can a Panchkula licence holder buy in Chandigarh?",
        p: [
          "A licence holder from Panchkula can buy from a licensed dealer in Chandigarh, provided the licence is valid for the area and covers the firearm and bore. We check this on the licence before any sale.",
        ],
      },
    ],
    documents: [
      "Parivar Pehchan Patra (family ID) details",
      "Proof of identity and address",
      "Proof of age",
      "Recent photographs",
      "Arms training certificate, for a new licence",
      "Any other document the licensing authority asks for",
    ],
    faqs: [
      { q: "How do I apply for an arms licence in Panchkula?", a: "Online on the Saral Haryana portal. Panchkula's licensing authority is the Commissioner of Police." },
      { q: "Is training compulsory for a Haryana arms licence?", a: "Yes. Haryana requires applicants for a new licence to complete arms training, which is booked online." },
      { q: "How do I check my Haryana arms licence status?", a: "Use the tracking feature on the Saral Haryana portal with your application details." },
      { q: "What is the fee for a gun licence in Haryana?", a: "Fees follow Schedule IV of the Arms Rules, 2016, and the amount is shown on Saral when you pay. Training has a separate fee." },
      { q: "Which documents are needed in Haryana?", a: "Family ID (Parivar Pehchan Patra) details, identity and address proof, age proof, photographs and the arms training certificate for a new licence." },
    ],
    links: [
      { label: "Saral Haryana", href: "https://saralharyana.gov.in/", note: "Apply for and track Haryana arms licence services." },
      { label: "NDAL-ALIS (Ministry of Home Affairs)", href: "https://ndal-alis.gov.in/armslicence/", note: "National database where every licence gets its UIN." },
    ],
    stepsHeading: "How do you apply for an arms licence in Haryana?",
    help: "Panchkula licence holders visit us regularly; Sector 17 is a short drive away. Bring your licence and we will confirm what it covers before you choose.",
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
    reading: [{ label: "Safe custody of firearms in Chandigarh", href: "/blog/safe-custody-of-firearms-in-chandigarh/" }, { label: "Antique and heirloom pieces", href: "/the-gunroom/antique-collectable/" }],
    faqs: [
      { q: "What happens to a firearm when the licence holder dies?", a: "The firearm should be deposited at the nearest police station or with a licensed dealer, as Section 21 of the Arms Act allows, while the family applies to the licensing authority." },
      { q: "Can a family member keep the firearm?", a: "A legal heir can apply to the licensing authority to hold it on their own licence. The authority decides each case." },
      { q: "Can Singh Gun House hold the firearm meanwhile?", a: "We are a licensed dealer, so ask us about safe custody while the paperwork is processed." },
    ],
    stepsHeading: "How is a licence or firearm transferred?",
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
    faqs: [
      { q: "What is a bore endorsement?", a: "Your licence lists the type and bore of the firearms you may hold. To buy a firearm of a different bore, the licensing authority has to add it to your licence first." },
      { q: "Can I buy a firearm before the endorsement is done?", a: "No. We can sell only within the type and bore already entered on your licence." },
      { q: "Is there a limit on how many firearms I can hold?", a: "Yes. Under the Arms Act, as amended in 2019, an individual may hold a maximum of two firearms." },
    ],
    stepsHeading: "How do you add a bore to your licence?",
    help: "We confirm what your licence currently allows and explain the next step before you buy.",
  },
  {
    slug: "air-gun-licence-rules",
    title: "Air gun licence rules in India",
    seoTitle: "Is an Air Gun Legal in India? Licence Rules Explained",
    description: "Do you need a licence for an air gun in India? The Arms Rules 2016 limit of 20 joules and .177 bore, who may sell air guns, and what to bring.",
    text: "When an air rifle or air pistol needs a licence, and when it does not.",
    who: "Anyone in Chandigarh, Mohali or Panchkula buying an air rifle or air pistol for target practice or sport shooting.",
    lead: "Air guns are legal in India, but they are regulated by the Arms Rules, 2016. Two numbers decide everything: the muzzle energy and the bore. An air gun with muzzle energy up to 20 joules (15 ft. lbs.) and a bore up to .177 inch (4.5 mm) can be bought from an authorised dealer without an arms licence. Above either limit, it is sold only to a valid arms licence holder.",
    steps: [
      "Check the air gun's bore and its rated muzzle energy, from the maker's specification.",
      "If it is .177 (4.5 mm) or smaller and up to 20 joules, no arms licence is needed. Bring identity and address proof.",
      "If it is above 20 joules or larger than .177 bore, a valid arms licence covering it is needed.",
      "Buy only from an authorised arms dealer or a licensed air weapon dealer, who must issue an invoice.",
      "Keep the invoice with the air gun, and store and carry it responsibly.",
    ],
    sections: [
      {
        h: "What do the Arms Rules say about air guns?",
        p: [
          "Rule 84 of the Arms Rules, 2016 says air weapons of any power may be sold only through an authorised arms and ammunition dealer or a licensed air weapon dealer. Air weapons up to 20 joules and .177 bore are sold against identity and residence proof, with an invoice. More powerful or larger-bore air weapons are sold only to a valid arms licence holder.",
        ],
      },
      {
        h: "Do PCP air guns need a licence?",
        p: [
          "Pre-charged pneumatic (PCP) air guns can be more powerful than spring or CO2 models. Many sport models in .177 are within the 20 joule limit, but some are not, so check the energy rating of the exact model. We confirm this for every model before you buy.",
        ],
      },
      {
        h: "Do air gun accessories need a licence?",
        p: [
          "Pellets, targets, CO2 cylinders, PCP pumps and cleaning kits do not need a licence. An air gun still needs regular care: clean the barrel, check the seals and store it unloaded, away from children.",
        ],
      },
    ],
    documents: [
      "Identity proof",
      "Residence proof",
      "Valid arms licence, for air guns above 20 joules or .177 bore",
    ],
    faqs: [
      { q: "Is an air gun legal in India?", a: "Yes. Air guns up to 20 joules and .177 bore can be bought from an authorised dealer without a licence. More powerful or larger-bore air guns need an arms licence." },
      { q: "Do I need a licence for a .22 air rifle?", a: "Yes. A bore larger than .177 (4.5 mm) brings the air rifle under licence, whatever its energy." },
      { q: "Can I buy an air gun online?", a: "Air guns may be sold only through an authorised arms dealer or a licensed air weapon dealer, who must take identity and residence proof and issue an invoice. We sell in store only." },
      { q: "Do you service air guns?", a: "Yes. We service and repair air rifles and air pistols, including PCP models, at our Sector 17 store in Chandigarh." },
      { q: "Can I buy a 10m match air rifle without a licence?", a: "Yes. Standard 10m match air rifles and air pistols are .177 bore and within 20 joules, so no arms licence is needed." },
    ],
    reading: [{ label: "Mohali Phase 6 shooting range", href: "/blog/mohali-phase-6-shooting-range-tricity-hub-2026/" }, { label: "Getting started in sport shooting", href: "/blog/getting-started-in-sport-shooting-in-the-tricity/" }, { label: "Air rifles and air pistols in store", href: "/the-gunroom/air-guns/" }, { label: "Air gun servicing in Chandigarh", href: "/services/air-gun-servicing/" }],
    stepsHeading: "How do you check if an air gun needs a licence?",
    table: {
      title: "Does your air gun need a licence?",
      head: ["Air gun", "Licence needed?", "Who can buy"],
      rows: [
        [".177 (4.5 mm) bore, up to 20 joules", "No", "A buyer with identity and residence proof, from an authorised dealer"],
        [".177 bore, above 20 joules", "Yes", "Valid arms licence holders only"],
        ["Larger than .177 bore (for example .22), any power", "Yes", "Valid arms licence holders only"],
      ],
    },
    help: "We stock air rifles and air pistols for target practice and sport, and confirm the licence position of every model before you buy. Pellets and targets are available in store, and we service and repair air guns.",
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
    faqs: [
      { q: "Should I bring originals or copies?", a: "Bring the originals and a set of self-attested copies. The licensing authority decides which it keeps." },
      { q: "Are the documents the same in Chandigarh, Punjab and Haryana?", a: "The core documents are similar everywhere, but each authority can ask for more. Haryana also links applications to the Parivar Pehchan Patra." },
    ],
    stepsHeading: "How should you prepare your documents?",
    help: "If you are unsure what to bring, call us before your visit.",
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);

// Short, factual answers for the Licence Help Centre.
export const licenceFaqs = [
  { q: "How long is an arms licence valid?", a: "Under the Arms Act as amended in 2019, a licence is valid for five years from the date it is granted or renewed." },
  { q: "How many firearms can one person hold?", a: "An individual may hold a maximum of two firearms, including those received by inheritance." },
  { q: "When should I apply for renewal?", a: "At least 60 days before the licence expires, as required by Rule 24 of the Arms Rules, 2016." },
  { q: "What is the minimum age for an arms licence?", a: "21 years. Under Section 9 of the Arms Act, a licence cannot be granted to anyone who has not completed 21 years of age." },
  { q: "How can I check my licence application status?", a: "On the portal you applied on: NDAL-ALIS for most applications, or Saral Haryana for Haryana and Panchkula. See our status guide." },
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
  { k: "Landmark", v: "We are in Sector 17-A, near Jagat Theatre." },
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
  { k: "The law", v: "We operate under the Arms Act, 1959 and the Arms Rules, 2016 (Ministry of Home Affairs, Government of India), as a licensed arms and ammunition dealer in U.T. Chandigarh." },
  { k: "What we sell", v: "Permissible arms (Category III) and restricted (Category I) firearms and ammunition, as our dealer licence allows." },
  { k: "Who can buy", v: "Only a buyer who produces a valid civilian arms licence (Form III) with the matching bore endorsement, plus photo ID." },
  { k: "How you buy", v: "There is no online checkout. Every sale is completed in person at our store in Sector 17-A." },
];
