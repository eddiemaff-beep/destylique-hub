/**
 * Homes catalog. To add a listing, copy an object into the matching array.
 * propertyType, subtype, city, and area must use the lists below or the file will not typecheck.
 * images is four paths. shotSet(n) builds a set; replace it with your own four files when you have them.
 */

export const propertyTypes = [
  "Flats / Apartments",
  "Houses",
  "Commercial Property",
  "Land",
  "Event Centre / Venue",
] as const;

export const subtypesByType = {
  "Flats / Apartments": [
    "Mini Flat (Room and Parlour)",
    "Self Contain (Single Rooms)",
    "Standard Apartment",
  ],
  Houses: [
    "Detached Bungalow",
    "Detached Duplex",
    "Semi-detached Bungalow",
    "Semi-detached Duplex",
    "Terraced Bungalow",
    "Terraced Duplex",
    "Maisonette",
  ],
  "Commercial Property": [
    "Church",
    "Factory",
    "Filling Station",
    "Hotel / Guest House",
    "Office Space",
    "Plaza / Complex / Mall",
    "Restaurant / Bar",
    "School",
    "Shop",
    "Tank Farm",
    "Warehouse",
  ],
  Land: [
    "Commercial Land",
    "Farm Land",
    "Industrial Land",
    "Mixed-use Land",
    "Residential Land",
  ],
  "Event Centre / Venue": ["Conference / Meeting / Training Room", "Hall"],
} as const;

export const abujaAreas = [
  "Wuse 2",
  "Wuse",
  "Maitama District",
  "Asokoro District",
  "Garki",
  "Gwarinpa",
  "Katampe",
  "Guzape District",
  "Lugbe District",
  "Central Area Phase 2",
  "Central Business District",
  "Cultural Zones",
  "Diplomatic Zones",
] as const;

export const lagosAreas = [
  "Victoria Island (VI)",
  "Ikoyi",
  "Lekki",
  "Ajah",
  "Amuwo Odofin",
  "Yaba",
  "Ikeja",
  "Ojo",
  "Oshodi",
  "Agege",
  "Apapa",
  "Iganmu",
  "Ipaja",
  "Badagry",
  "Ikorodu",
  "Oyingbo",
  "Lagos Island Central (Eko)",
  "Epe",
] as const;

type AbujaArea = (typeof abujaAreas)[number];
type LagosArea = (typeof lagosAreas)[number];

type Place = { city: "Abuja"; area: AbujaArea } | { city: "Lagos"; area: LagosArea };

type Kind = {
  [Key in keyof typeof subtypesByType]: {
    propertyType: Key;
    subtype: (typeof subtypesByType)[Key][number];
  };
}[keyof typeof subtypesByType];

const estateShots = [
  "/images/estate-villa.jpg",
  "/images/estate-interior.jpg",
  "/images/estate-dining.jpg",
  "/images/estate-room.jpg",
  "/images/estate-terrace.jpg",
  "/images/estate-tower.jpg",
  "/images/estate-site.jpg",
] as const;

export function shotSet(start: number): [string, string, string, string] {
  return [0, 1, 2, 3].map((step) => estateShots[(start + step) % estateShots.length]) as [
    string,
    string,
    string,
    string,
  ];
}

type CatalogItem = Place &
  Kind & {
    id: string;
    name: string;
    street: string;
    images: readonly [string, string, string, string];
    alt: string;
  };

export type SaleListing = CatalogItem & {
  amount: string;
  spec: string;
  features?: readonly string[];
  notice?: string;
  placeLabel?: string;
  ctaLabel?: string;
  ctaText?: string;
};
export type RentListing = CatalogItem & { stay: "rent" | "shortlet"; price: string; spec: string };
export type BuildListing = CatalogItem & { stage: string; progress: number };
export type DoneListing = CatalogItem;

export type AnyListing = SaleListing | RentListing | BuildListing | DoneListing;

export const saleListings: SaleListing[] = [
  {
    id: "colours-terraces",
    name: "COLOURS TERRACES",
    propertyType: "Houses",
    subtype: "Terraced Duplex",
    city: "Abuja",
    area: "Guzape District",
    street: "Abdulkarim Adisa Close",
    amount: "Middle Units: ₦380,000,000 | Corner Units: ₦400,000,000",
    spec: "4-Bedroom Terraced House (3 Floors + 1-Room BQ + Lock-up Garage)",
    features: [
      "Fully Automated Smart Home",
      "Luxury Fitted Kitchen",
      "3 Floors",
      "Private Lock-up Garage",
      "Fenced Gate Security",
      "1-Room Boys' Quarters (BQ)",
    ],
    notice: "N.B: Solid payment structure only — No part payments accepted.",
    placeLabel: "Abdulkarim Adisa Close, Guzape District, Abuja",
    ctaLabel: "Book Viewing / Inquire",
    ctaText:
      "Hi DEstylique Homes, I am on the website and would love to book a viewing or get more info regarding the 4-Bedroom Colours Terraces in Guzape District, Abuja.",
    images: [
      "/assets/properties/guzape-front.jpg",
      "/assets/properties/guzape-compound.jpg",
      "/assets/properties/guzape-kitchen.jpg",
      "/assets/properties/guzape-interior.jpg",
    ],
    alt: "COLOURS TERRACES, a 4-bedroom terraced house in Guzape District, Abuja",
  },
  {
    id: "lekki-p1-750sqm-land",
    name: "750sqm Bare Land — Lekki Phase 1",
    propertyType: "Land",
    subtype: "Residential Land",
    city: "Lagos",
    area: "Lekki",
    street: "Off African Lane, Lekki Phase 1",
    amount: "₦1,500,000,000",
    spec: "750 sqm | Title: Certificate of Occupancy (C of O)",
    features: ["Dry Bare Land", "Prime Off-African Lane Location", "Verified C of O Title"],
    placeLabel: "Off African Lane, Lekki Phase 1, Lagos",
    images: shotSet(1),
    alt: "750sqm bare land for sale in Lekki Phase 1",
  },
  {
    id: "chevron-986sqm-land",
    name: "986sqm Land — Carlton Gate Estate",
    propertyType: "Land",
    subtype: "Residential Land",
    city: "Lagos",
    area: "Lekki",
    street: "Carlton Gate Estate, Chevron Drive",
    amount: "₦950,000,000",
    spec: "986 sqm | Gated Serviced Estate",
    features: ["986 sqm Plot", "Carlton Gate Estate", "24/7 Estate Security"],
    placeLabel: "Carlton Gate Estate, Chevron Drive, Lekki, Lagos",
    images: shotSet(2),
    alt: "986sqm land for sale at Carlton Gate Estate, Chevron Drive",
  },
  {
    id: "amuwo-industrial-complex",
    name: "4.4-Acre Industrial Warehouse Complex",
    propertyType: "Commercial Property",
    subtype: "Warehouse",
    city: "Lagos",
    area: "Amuwo Odofin",
    street: "LSDPC Industrial Estate, Oshodi-Apapa Expressway",
    amount: "₦10,000,000,000",
    spec: "4.4 Acres | 7 Warehouse Bays (9,290+ sqm) | 200-Tonne Cold Storage",
    features: [
      "7 Renovated Warehouse Bays (9,290+ sqm)",
      "200-Tonne Cold Storage Facility",
      "Office Spaces & 3 Boardrooms",
      "24-Hour Security Infrastructure & 4 Security Quarters",
      "2 Industrial Boreholes",
      "Parking for 50+ Vehicles",
    ],
    notice: "Title: Leasehold Interest (80 years unexpired term).",
    placeLabel: "LSDPC Industrial Estate, Amuwo Odofin, Oshodi-Apapa Expressway, Lagos",
    images: shotSet(3),
    alt: "Prime industrial property and warehouses in Amuwo Odofin, Lagos",
  },
  {
    id: "osborne-p1-twin-duplexes",
    name: "2 Wings of 4-Bedroom Duplexes",
    propertyType: "Houses",
    subtype: "Semi-detached Duplex",
    city: "Lagos",
    area: "Ikoyi",
    street: "Osborne Phase 1",
    amount: "₦3,850,000,000",
    spec: "2 Wings | 4 Bed + BQ per Unit | 1,290 sqm Land",
    features: [
      "4 Bedrooms per Unit",
      "Dedicated BQ for Each Unit",
      "Expansive 1,290 sqm Land Size",
      "Title: Federal Certificate of Occupancy (C of O)",
    ],
    placeLabel: "Osborne Phase 1, Ikoyi, Lagos",
    images: shotSet(4),
    alt: "2 wings of 4-bedroom duplexes for sale in Osborne Phase 1, Ikoyi",
  },
  {
    id: "vgc-harris-detached",
    name: "4-Bedroom Detached House — VGC",
    propertyType: "Houses",
    subtype: "Detached Duplex",
    city: "Lagos",
    area: "Lekki",
    street: "Harris Drive, VGC",
    amount: "Finished: ₦320,000,000 | Carcass: ₦260,000,000",
    spec: "4 Bed | BQ | Fitted Kitchen & Luxury Finishing",
    features: [
      "Fitted Kitchen with Accessories & Heat Extractor",
      "Modern Day POP Ceiling & Detailed Finishing",
      "Fitted Wardrobes & Water Heaters",
      "Ample Parking Space + Boys' Quarters (BQ)",
    ],
    placeLabel: "Harris Drive, VGC, Lekki, Lagos",
    images: shotSet(5),
    alt: "4-bedroom detached house for sale on Harris Drive, VGC, Lekki",
  },
  {
    id: "lekki-p1-brand-new-4bed",
    name: "Brand New 4-Bedroom Duplex",
    propertyType: "Houses",
    subtype: "Detached Duplex",
    city: "Lagos",
    area: "Lekki",
    street: "Lekki Phase 1",
    amount: "₦580,000,000",
    spec: "4 Bed | Balcony | Title: Governor's Consent",
    features: [
      "Fitted Kitchen with Accessories & Heat Extractor",
      "Modern Day POP Ceiling & Luxury Finishing",
      "Fitted Wardrobes & Water Heaters",
      "Private Balcony & Ample Parking Space",
    ],
    notice: "Title Document: Governor's Consent.",
    placeLabel: "Lekki Phase 1, Lagos",
    images: shotSet(6),
    alt: "Brand new 4-bedroom duplex for sale in Lekki Phase 1",
  },
  {
    id: "ajah-5bed-luxury-detached",
    name: "5-Bedroom Luxury Detached House",
    propertyType: "Houses",
    subtype: "Detached Duplex",
    city: "Lagos",
    area: "Ajah",
    street: "Ajah",
    amount: "₦850,000,000",
    spec: "5 Bed | Cinema | Gym | Pool | Rooftop Terrace | BQ",
    features: [
      "Private Cinema, Gym & Swimming Pool",
      "Expansive Rooftop Terrace & Balcony",
      "Fitted Kitchen with Accessories & Heat Extractor",
      "Modern POP Ceiling, Wardrobes & Water Heaters",
      "Ample Parking Space + Boys' Quarters (BQ)",
    ],
    placeLabel: "Ajah, Lagos",
    images: shotSet(0),
    alt: "5-bedroom detached house with pool and cinema in Ajah, Lagos",
  },
  {
    id: "ipaja-command-4bed-semi",
    name: "4-Bedroom Semi-Detached Duplex",
    propertyType: "Houses",
    subtype: "Semi-detached Duplex",
    city: "Lagos",
    area: "Ipaja",
    street: "Off Command Road",
    amount: "₦180,000,000",
    spec: "4 Bed (All Ensuite) | Gated Estate | Title: C of O",
    features: [
      "Brand New Modern Architecture in Gated Estate",
      "All Rooms Ensuite + Spacious Living Area",
      "Fitted Kitchen, Chandeliers & POP Ceiling",
      "Private Balcony, Clean Water & Ample Parking",
    ],
    notice: "Title: Certificate of Occupancy (C of O).",
    placeLabel: "Off Command Road, Ipaja, Lagos",
    images: shotSet(1),
    alt: "4-bedroom semi-detached duplex off Command Road, Ipaja",
  },
  {
    id: "lekki-p1-brand-new-3bed-apt",
    name: "Brand New 3-Bedroom Apartment",
    propertyType: "Flats / Apartments",
    subtype: "Standard Apartment",
    city: "Lagos",
    area: "Lekki",
    street: "Lekki Phase 1",
    amount: "₦340,000,000",
    spec: "3 Bed | Swimming Pool | Luxury Finishing",
    features: [
      "Shared Swimming Pool & Ample Parking Space",
      "Fitted Kitchen with Accessories & Heat Extractor",
      "Modern POP Ceiling, Wardrobes & Water Heaters",
    ],
    placeLabel: "Lekki Phase 1, Lagos",
    images: shotSet(2),
    alt: "Brand new 3-bedroom apartment for sale in Lekki Phase 1",
  },
  {
    id: "apapa-tincan-4400sqm-land",
    name: "4,400sqm Mixed-Use Land — Apapa",
    propertyType: "Land",
    subtype: "Mixed-use Land",
    city: "Lagos",
    area: "Apapa",
    street: "Apapa-Oshodi-Oworonshoki Expressway, Mile 2 / Tincan",
    amount: "₦3,999,000,000",
    spec: "4,400 sqm | Title: Lagos State C of O",
    features: [
      "4,400 sqm Strategic Expressway Frontage",
      "Proximity to Mile 2 & Tincan Island Port",
      "Title: Lagos State Certificate of Occupancy (C of O)",
    ],
    placeLabel: "Apapa-Oshodi-Oworonshoki Expressway, Mile 2 / Tincan Island Bridge, Apapa, Lagos",
    images: shotSet(3),
    alt: "4,400sqm mixed-use land along Apapa-Oshodi Expressway",
  },
  {
    id: "stone-court",
    name: "Stone Court",
    propertyType: "Houses",
    subtype: "Detached Duplex",
    city: "Lagos",
    area: "Ikoyi",
    street: "14 Bourdillon Road",
    amount: "₦850,000,000",
    spec: "5 Bed | 6 Bath | Detached Duplex",
    images: shotSet(0),
    alt: "Detached duplex for sale in Ikoyi",
  },
  {
    id: "palm-row",
    name: "Palm Row",
    propertyType: "Houses",
    subtype: "Terraced Duplex",
    city: "Lagos",
    area: "Lekki",
    street: "8 Admiralty Way",
    amount: "₦420,000,000",
    spec: "4 Bed | 4 Bath | Terraced Duplex",
    images: shotSet(1),
    alt: "Terraced duplex terrace in Lekki",
  },
  {
    id: "katampe-court",
    name: "Katampe Court",
    propertyType: "Houses",
    subtype: "Detached Bungalow",
    city: "Abuja",
    area: "Katampe",
    street: "3 Ibrahim Way",
    amount: "₦310,000,000",
    spec: "4 Bed | 4 Bath | Detached Bungalow",
    images: shotSet(2),
    alt: "Detached bungalow for sale in Katampe",
  },
  {
    id: "bevril-house",
    name: "Bevril House",
    propertyType: "Houses",
    subtype: "Detached Duplex",
    city: "Lagos",
    area: "Agege",
    street: "23 Benin Road, Bevril Estate",
    amount: "₦145,000,000",
    spec: "4 Bed | 4 Bath | Detached Duplex",
    images: shotSet(3),
    alt: "Duplex for sale in Bevril Estate",
  },
  {
    id: "yaba-studio",
    name: "Yaba Studio",
    propertyType: "Flats / Apartments",
    subtype: "Mini Flat (Room and Parlour)",
    city: "Lagos",
    area: "Yaba",
    street: "22 Herbert Macaulay Way",
    amount: "₦48,000,000",
    spec: "1 Bed | 1 Bath | Mini Flat (Room and Parlour)",
    images: shotSet(4),
    alt: "Mini flat for sale in Yaba",
  },
  {
    id: "epe-acre",
    name: "Epe Acre",
    propertyType: "Land",
    subtype: "Commercial Land",
    city: "Lagos",
    area: "Epe",
    street: "Lekki-Epe Expressway",
    amount: "₦95,000,000",
    spec: "Commercial Land",
    images: shotSet(5),
    alt: "Commercial land for sale in Epe",
  },
  {
    id: "vi-annex",
    name: "VI Annex",
    propertyType: "Commercial Property",
    subtype: "Office Space",
    city: "Lagos",
    area: "Victoria Island (VI)",
    street: "23 Adeola Odeku Street",
    amount: "₦620,000,000",
    spec: "Office Space",
    images: shotSet(6),
    alt: "Office building for sale on Victoria Island",
  },
];

export const rentListings: RentListing[] = [
  {
    id: "maitama-wing",
    name: "Maitama Wing",
    propertyType: "Houses",
    subtype: "Detached Duplex",
    city: "Abuja",
    area: "Maitama District",
    street: "12 IBB Boulevard",
    stay: "rent",
    price: "₦18,000,000 / year",
    spec: "4 Bed | 5 Bath | Detached Duplex",
    images: shotSet(7),
    alt: "Duplex for yearly rent in Maitama",
  },
  {
    id: "lekki-shortlet",
    name: "Lekki Shortlet",
    propertyType: "Houses",
    subtype: "Terraced Duplex",
    city: "Lagos",
    area: "Lekki",
    street: "4 Chevron Drive",
    stay: "shortlet",
    price: "₦85,000 / night Shortlet",
    spec: "3 Bed | 3 Bath | Terraced Duplex",
    images: shotSet(8),
    alt: "Shortlet terrace house in Lekki",
  },
  {
    id: "wuse-room",
    name: "Wuse Room",
    propertyType: "Flats / Apartments",
    subtype: "Self Contain (Single Rooms)",
    city: "Abuja",
    area: "Wuse 2",
    street: "9 Aminu Kano Crescent",
    stay: "rent",
    price: "₦2,400,000 / year",
    spec: "1 Bed | 1 Bath | Self Contain (Single Rooms)",
    images: shotSet(9),
    alt: "Self contain for rent in Wuse 2",
  },
  {
    id: "allen-lease",
    name: "Allen Lease",
    propertyType: "Commercial Property",
    subtype: "Office Space",
    city: "Lagos",
    area: "Ikeja",
    street: "18 Allen Avenue",
    stay: "rent",
    price: "₦12,000,000 / year",
    spec: "Office Space",
    images: shotSet(10),
    alt: "Office for lease in Ikeja",
  },
  {
    id: "asokoro-lodge",
    name: "Asokoro Lodge",
    propertyType: "Houses",
    subtype: "Detached Bungalow",
    city: "Abuja",
    area: "Asokoro District",
    street: "2 Gana Street",
    stay: "shortlet",
    price: "₦85,000 / night Shortlet",
    spec: "3 Bed | 3 Bath | Detached Bungalow",
    images: shotSet(11),
    alt: "Shortlet bungalow in Asokoro",
  },
  {
    id: "creek-store",
    name: "Creek Store",
    propertyType: "Commercial Property",
    subtype: "Warehouse",
    city: "Lagos",
    area: "Apapa",
    street: "7 Creek Road",
    stay: "rent",
    price: "₦6,500,000 / year",
    spec: "Warehouse",
    images: shotSet(12),
    alt: "Warehouse for lease in Apapa",
  },
];

export const buildListings: BuildListing[] = [
  {
    id: "harbour-line",
    name: "Harbour Line",
    propertyType: "Commercial Property",
    subtype: "Plaza / Complex / Mall",
    city: "Lagos",
    area: "Lekki",
    street: "Waterfront Drive",
    stage: "Foundation Stage",
    progress: 30,
    images: shotSet(13),
    alt: "Foundation works on a Lekki waterfront site",
  },
  {
    id: "palm-axis",
    name: "Palm Axis",
    propertyType: "Commercial Property",
    subtype: "Office Space",
    city: "Lagos",
    area: "Ikeja",
    street: "Oba Akinjobi Way",
    stage: "Superstructure",
    progress: 45,
    images: shotSet(14),
    alt: "Office project rising in Ikeja",
  },
  {
    id: "quarry-house",
    name: "Quarry House",
    propertyType: "Houses",
    subtype: "Detached Duplex",
    city: "Lagos",
    area: "Ikoyi",
    street: "6 Glover Road",
    stage: "Finishing Stage",
    progress: 85,
    images: shotSet(15),
    alt: "Duplex nearing completion in Ikoyi",
  },
  {
    id: "lugbe-yards",
    name: "Lugbe Yards",
    propertyType: "Land",
    subtype: "Commercial Land",
    city: "Abuja",
    area: "Lugbe District",
    street: "Airport Road",
    stage: "Foundation Stage",
    progress: 30,
    images: shotSet(16),
    alt: "Commercial land project in Lugbe",
  },
  {
    id: "cbd-hall",
    name: "CBD Hall",
    propertyType: "Event Centre / Venue",
    subtype: "Hall",
    city: "Abuja",
    area: "Central Business District",
    street: "Shehu Shagari Way",
    stage: "Finishing Stage",
    progress: 85,
    images: shotSet(17),
    alt: "Event hall in finishing stage",
  },
];

export const doneListings: DoneListing[] = [
  {
    id: "court-eleven",
    name: "Court Eleven",
    propertyType: "Houses",
    subtype: "Detached Duplex",
    city: "Lagos",
    area: "Victoria Island (VI)",
    street: "Adeola Odeku Street",
    images: shotSet(18),
    alt: "Completed limestone interior on Victoria Island",
  },
  {
    id: "lagoon-terrace",
    name: "Lagoon Terrace",
    propertyType: "Houses",
    subtype: "Terraced Duplex",
    city: "Lagos",
    area: "Lekki",
    street: "Admiralty Way",
    images: shotSet(19),
    alt: "Completed terrace overlooking the lagoon",
  },
  {
    id: "daylight-suite",
    name: "Daylight Suite",
    propertyType: "Flats / Apartments",
    subtype: "Standard Apartment",
    city: "Lagos",
    area: "Victoria Island (VI)",
    street: "Akin Adesola Street",
    images: shotSet(20),
    alt: "Completed apartment interior",
  },
  {
    id: "garki-hall",
    name: "Garki Hall",
    propertyType: "Event Centre / Venue",
    subtype: "Hall",
    city: "Abuja",
    area: "Garki",
    street: "5 Tafawa Balewa Way",
    images: shotSet(21),
    alt: "Completed event hall in Garki",
  },
  {
    id: "gwarinpa-court",
    name: "Gwarinpa Court",
    propertyType: "Houses",
    subtype: "Detached Bungalow",
    city: "Abuja",
    area: "Gwarinpa",
    street: "1st Avenue",
    images: shotSet(22),
    alt: "Completed bungalow in Gwarinpa",
  },
];

export function subtypesFor(type: string) {
  if (type in subtypesByType) {
    return subtypesByType[type as keyof typeof subtypesByType];
  }
  return [] as const;
}

export function matchesListing(
  item: CatalogItem,
  query: { type: string; subtype: string; area: string; street: string },
) {
  if (query.type && item.propertyType !== query.type) return false;
  if (query.subtype && item.subtype !== query.subtype) return false;
  if (query.area && item.area !== query.area) return false;
  const needle = query.street.trim().toLowerCase();
  if (!needle) return true;
  return `${item.street} ${item.name} ${item.area}`.toLowerCase().includes(needle);
}
