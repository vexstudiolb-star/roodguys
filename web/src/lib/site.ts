export const site = {
  name: "Roof Guys",
  legalName: "The Roof Repair Guys",
  tagline: "Commercial roofing done right.",
  url: "https://roofguys.com",
  phone: "(916) 229-9900",
  phoneHref: "tel:+19162299900",
  email: "info@roofguys.com",
  emailHref: "mailto:info@roofguys.com",
  license: "625052",
  address: "459 Olivadi Way, Sacramento, CA 95834",
  streetAddress: "459 Olivadi Way",
  city: "Sacramento",
  state: "CA",
  zip: "95834",
  country: "US",
  geo: { lat: 38.6401, lng: -121.5089 },
  foundingYear: 1991,
  region: "Sacramento Valley to the Bay Area",
  years: "30+",
  description:
    "Trusted commercial roofing contractor in Sacramento and the Bay Area. TPO, coatings, leak repair, healthcare roofing, and structural repairs by in-house crews. License #625052.",
} as const;

const IMG =
  "https://img1.wsimg.com/isteam/ip/08d0831c-d303-453e-b403-8cccf862643c";

export const images = {
  hero: `${IMG}/website%20flat1.jpg`,
  commercial: `${IMG}/tpo1.jpg`,
  coatings: `${IMG}/WEBSITE%20-%20RED%20HAT.jpg`,
  leaks: `${IMG}/WEBSITE%20WHITE%20HAT.jpg`,
  multifamily: `${IMG}/Siding-commercial-siding.png`,
  healthcare: `${IMG}/KAISER%20MED%20CENTER.jpg`,
  structural: `${IMG}/STRUCTURAL%20REPAIRS.jpg`,
  clayTile: `${IMG}/clay%20tile%20renovation.jpg`,
} as const;

export type Service = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  image: string;
  body: string[];
  highlights: string[];
};

export const services: Service[] = [
  {
    slug: "commercial-roofing",
    title: "Commercial Roofing",
    short: "Systems engineered for scale, durability, and life-cycle value.",
    summary:
      "Specialized systems for offices, warehouses, retail centers, medical facilities, and multi-family properties.",
    image: images.commercial,
    body: [
      "Commercial roofing involves specialized systems and services designed to protect and extend the lifespan of large-scale structures such as office buildings, warehouses, retail centers, medical facilities, and multi-family properties. Unlike residential roofs, commercial roofs typically feature low-slope or flat designs that require materials and installation methods engineered for durability, energy efficiency, and weather resistance.",
      "A quality commercial roofing system includes not only the surface covering—such as TPO, PVC, EPDM, or modified bitumen—but also insulation, drainage, and structural components that ensure long-term performance. Proper installation and maintenance reduce operational risks, prevent costly water intrusion, and safeguard the building’s occupants, equipment, and assets.",
      "Our crews handle new roof installation, tear-offs and replacements, structural retrofits, leak detection and repair, coatings, and ongoing preventative maintenance programs—with reliable protection and minimized business disruption.",
    ],
    highlights: [
      "TPO, PVC, EPDM & modified bitumen",
      "New installs, tear-offs & replacements",
      "Preventative maintenance programs",
      "In-house crews only",
    ],
  },
  {
    slug: "commercial-roof-coatings",
    title: "Commercial Roof Coatings",
    short: "Extend roof life 10–20 years at a fraction of replacement cost.",
    summary:
      "Seamless, watertight coating systems that stop leaks, reflect heat, and reduce HVAC strain.",
    image: images.coatings,
    body: [
      "At Roof Guys, we specialize in protecting and extending the life of commercial buildings through expert roofing systems and advanced coating solutions. For more than 30 years, we have delivered dependable results for offices, warehouses, retail centers, healthcare facilities, and senior living properties throughout Northern California and the Bay Area.",
      "Our commercial roof coatings give property owners a cost-effective alternative to full replacement. These systems create a seamless and watertight barrier that eliminates leaks, reflects sunlight to lower energy costs, and reduces HVAC strain.",
      "Coatings extend roof life by 10 to 20 years at a fraction of replacement cost, and they can be applied directly over the existing roof with minimal disruption to daily operations.",
    ],
    highlights: [
      "10–20 year life extension",
      "Energy-reflective systems",
      "Minimal operational disruption",
      "Applied over existing roofs",
    ],
  },
  {
    slug: "commercial-leak-repairs",
    title: "Commercial Leak Repairs",
    short: "Find the true source. Restore watertight protection fast.",
    summary:
      "Diagnostic leak repair for flat and low-slope TPO, PVC, EPDM, modified bitumen, and metal systems.",
    image: images.leaks,
    body: [
      "Roof leaks can cause costly damage to equipment, inventory, and tenant spaces if not addressed quickly. Our team specializes in diagnosing and repairing commercial roof leaks on flat and low-slope systems including TPO, PVC, EPDM, modified bitumen, and metal.",
      "Our process begins with a thorough inspection to identify the true source of the leak, not just the visible symptoms. We then provide targeted repairs that restore watertight protection, minimize business disruption, and extend the life of your roof.",
      "Ongoing maintenance plans are also available to prevent future problems before they impact your operations.",
    ],
    highlights: [
      "Root-cause leak diagnosis",
      "Flat & low-slope specialists",
      "Targeted, lasting repairs",
      "Preventative maintenance plans",
    ],
  },
  {
    slug: "multi-family-roofing-siding",
    title: "Multi-Family Roofing & Siding",
    short: "Durability, safety, and curb appeal for apartment communities.",
    summary:
      "Large-scale roofing and siding for apartments, condominiums, and multi-family properties.",
    image: images.multifamily,
    body: [
      "Apartment complexes, condominiums, and other multi-family properties require roofing and siding solutions that balance durability, safety, and visual appeal. Our team has extensive experience managing projects of this scale, working directly with property managers, boards, and owners to deliver reliable results with minimal disruption to residents.",
      "Services include new roof installation, leak detection and repair, siding replacement, and preventative maintenance programs designed to protect your investment and control long-term costs.",
      "Whether it is a single building or a large complex, we provide solutions that enhance property value and safeguard residents.",
    ],
    highlights: [
      "Roofing & siding in one partner",
      "Resident-conscious scheduling",
      "Property manager coordination",
      "Investment protection programs",
    ],
  },
  {
    slug: "healthcare-roofing",
    title: "Hospital & Healthcare Roofing",
    short: "OSHPD-experienced systems for uninterrupted care environments.",
    summary:
      "Roofing solutions tailored to hospitals, clinics, and medical centers with strict operational standards.",
    image: images.healthcare,
    body: [
      "With extensive OSHPD experience, our team delivers roofing systems that meet the strictest standards for healthcare facilities. Hospitals, clinics, and medical centers require roofing solutions that ensure safety, reliability, and uninterrupted operations.",
      "Services include new roof installation, leak detection and repair, coatings, replacements, and preventative maintenance programs. We follow infection control protocols, manage noise, and coordinate scheduling to minimize any impact on patient care and facility operations.",
      "Our goal is to provide long-lasting protection and energy-efficient systems that safeguard patients, staff, and critical medical equipment.",
    ],
    highlights: [
      "OSHPD project experience",
      "Infection control protocols",
      "Noise & schedule management",
      "Critical facility protection",
    ],
  },
  {
    slug: "structural-truss-repairs",
    title: "Structural Truss & Sag Repairs",
    short: "In-house structural capability most roofers will not touch.",
    summary:
      "Correct truss failures and sagging roofs to restore integrity and long-term performance.",
    image: images.structural,
    body: [
      "We don’t use subcontractors—our in-house team ensures reliable results. We specialize in correcting truss failures and sagging roofs to bring back structural integrity and long-term performance.",
      "When damaged, roof trusses can compromise the structural integrity of the roof system. Isolated damage to one or two trusses will typically not result in structural failure of the roof system, but could cause the roof and/or the ceiling to sag.",
      "Our team has the capability to correct sagging, retrofit trusses, and restore structural integrity in situations other roofers will not address.",
    ],
    highlights: [
      "In-house structural crews",
      "Truss retrofit & repair",
      "Sag correction expertise",
      "No subcontractor handoffs",
    ],
  },
  {
    slug: "historic-clay-tile",
    title: "Historic Clay Tile Renovation",
    short: "Preserve timeless beauty. Deliver modern durability.",
    summary:
      "Expert historic clay tile restoration with matched materials and original character.",
    image: images.clayTile,
    body: [
      "Expert historic clay tile restoration—preserving timeless beauty while ensuring modern durability.",
      "Our team of experts can locate and match historical tiles. We understand the importance of returning the appearance and physical integrity of the historical roofing system back to its original condition.",
    ],
    highlights: [
      "Historical tile matching",
      "Character-preserving restoration",
      "Modern performance upgrades",
      "Craftsmanship-led delivery",
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const clients = [
  "Property managers",
  "Senior living communities",
  "Healthcare facilities",
  "Apartment complexes",
  "Institutional owners",
] as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
