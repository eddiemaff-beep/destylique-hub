/**
 * DEstylique copy, contacts, and image paths.
 * Swap text and filenames here; photos live in public/images.
 */

export type Division = "fashion" | "estate";

export const house = {
  name: "DEstylique",
  domain: "destylique.com.ng",
  city: "Lagos",
};

export const fashionWhatsApp = "2347089990259";
export const estateWhatsApp = "2347089993865";

export const fashionConsultText =
  "Hi DEstylique, I would love to book a luxury fashion/styling consultation.";

export function whatsappLink(phone: string, text: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export const fashionContact = {
  email: "studio@destylique.com.ng",
  phone: "+234 708 999 0259",
  phoneHref: whatsappLink(fashionWhatsApp, fashionConsultText),
  address: "14 Adeola Odeku Street, Victoria Island, Lagos",
  hours: "Tuesday to Saturday, by appointment",
};

export const estateContact = {
  email: "projects@destylique.com.ng",
  phone: "+234 708 999 3865",
  phoneHref: whatsappLink(
    estateWhatsApp,
    "Hi DEstylique Homes, I would like to speak with the practice.",
  ),
  address: "14 Adeola Odeku Street, Victoria Island, Lagos",
  hours: "Monday to Friday, 9:00–17:00",
};

export const fashionHeadline = "Fashion Beyond Imagination";

export const hubFashion =
  "DEstylique Fashion Studio — Fashion Beyond Imagination";

export const hubHomes =
  "DEstylique Homes — The Ultimate Real Estate & Project Management Solutions";

export type FulfillmentMode = "in-stock" | "pre-order" | "affiliate" | "bespoke";

export type FashionPiece = {
  title: string;
  detail: string;
  price?: string;
  fulfillment?: FulfillmentMode;
  badge?: string;
  buyUrl?: string;
  ctaLabel?: string;
  whatsappText?: string;
  images: readonly [string, string, string, string];
  alt: string;
};

export type FashionCollection = {
  id: string;
  title: string;
  text: string;
  pieces: FashionPiece[];
};

export const fashionCollections: FashionCollection[] = [
  {
    id: "accessories",
    title: "Eyewear, Tech & Accessories",
    text: "Curated fashion sunshades, AI smart glasses, timepieces, bracelets, and headwear—available in Lagos or via global partner boutiques.",
    pieces: [
      {
        title: "Meta Ray-Ban Wayfarer AI",
        detail: "Smart audio & camera eyewear, polarized lenses",
        price: "$299 (Global Partner)",
        fulfillment: "affiliate",
        badge: "Partner Curated",
        buyUrl: "https://amazon.com", // Replace with your Amazon / Impact affiliate link
        ctaLabel: "Shop via Partner Store",
        images: [
          "/images/fashion-mens-charcoal.jpg", // Replace with your eyewear photo in public/images/
          "/images/fashion-mens-side.jpg",
          "/images/fashion-mens-ivory.jpg",
          "/images/fashion-atelier.jpg",
        ],
        alt: "AI smart sunglasses curated by DEstylique",
      },
      {
        title: "Noir Acetate Sunshades",
        detail: "UV400 sculpted frame, gold temple hardware",
        price: "₦32,000 | $35",
        fulfillment: "in-stock",
        badge: "In Stock • Lagos",
        // Add your Paystack link below once created, or leave empty to order via WhatsApp
        buyUrl: "",
        ctaLabel: "Order Now",
        whatsappText:
          "Hi DEstylique Studio, I would like to order the Noir Acetate Sunshades (₦32,000).",
        images: [
          "/images/fashion-noir.jpg", // Replace with your sunglasses photo in public/images/
          "/images/fashion-noir-side.jpg",
          "/images/fashion-champagne.jpg",
          "/images/fashion-indigo.jpg",
        ],
        alt: "Noir acetate luxury sunshades",
      },
      {
        title: "Aurelia Cuff & Chronograph Set",
        detail: "18k gold-plated stainless steel bracelet & minimalist watch",
        price: "₦45,000 | $48",
        fulfillment: "pre-order",
        badge: "Pre-Order • 10–14 Days",
        buyUrl: "",
        ctaLabel: "Pre-Order Piece",
        whatsappText:
          "Hi DEstylique Studio, I would like to pre-order the Aurelia Cuff & Chronograph Set (₦45,000).",
        images: [
          "/images/fashion-champagne.jpg", // Replace with your watch/bracelet photo in public/images/
          "/images/fashion-ivory.jpg",
          "/images/fashion-indigo.jpg",
          "/images/fashion-noir.jpg",
        ],
        alt: "Gold cuff bracelet and minimalist watch set",
      },
    ],
  },
  {
    id: "ready",
    title: "Ready-to-Wear Collections",
    text: "Unisex and tailored RTW sets, footwear, and seasonal drops. Limited numbers in Lagos plus curated international pre-orders.",
    pieces: [
      {
        title: "Ivory Architecture",
        detail: "Wool-silk tailoring, relaxed luxury silhouette",
        price: "₦85,000 | $85",
        fulfillment: "in-stock",
        badge: "In Stock • Lagos",
        ctaLabel: "Order Now",
        whatsappText:
          "Hi DEstylique Studio, I want to order the Ivory Architecture RTW piece (₦85,000).",
        images: [
          "/images/fashion-ivory.jpg",
          "/images/fashion-noir.jpg",
          "/images/fashion-champagne.jpg",
          "/images/fashion-indigo.jpg",
        ],
        alt: "Ivory tailored jumpsuit",
      },
      {
        title: "Noir Column",
        detail: "Evening silk-crepe, ready in limited sizes (S–XL)",
        price: "₦95,000 | $95",
        fulfillment: "in-stock",
        badge: "Limited Stock",
        ctaLabel: "Order Now",
        whatsappText:
          "Hi DEstylique Studio, I want to order the Noir Column RTW gown (₦95,000).",
        images: [
          "/images/fashion-noir.jpg",
          "/images/fashion-noir-side.jpg",
          "/images/fashion-ivory.jpg",
          "/images/fashion-champagne.jpg",
        ],
        alt: "Black evening column from the ready-to-wear edit",
      },
      {
        title: "Champagne Drape",
        detail: "Evening metallic chiffon, unisex resort & occasion edit",
        price: "₦75,000 | $75",
        fulfillment: "pre-order",
        badge: "Pre-Order • 10–14 Days",
        ctaLabel: "Pre-Order Piece",
        whatsappText:
          "Hi DEstylique Studio, I would like to pre-order the Champagne Drape RTW piece (₦75,000).",
        images: [
          "/images/fashion-champagne.jpg",
          "/images/fashion-ivory.jpg",
          "/images/fashion-indigo.jpg",
          "/images/fashion-noir.jpg",
        ],
        alt: "Champagne ready-to-wear evening dress",
      },
    ],
  },
  {
    id: "tailoring",
    title: "Bespoke Men's Tailoring",
    text: "Suits cut in the atelier, patterned to the client, and finished for the rooms where he actually works.",
    pieces: [
      {
        title: "Charcoal Lounge",
        detail: "Wool suit, gold pocket square • Custom made to measure",
        fulfillment: "bespoke",
        badge: "Bespoke Commission",
        ctaLabel: "Book Fitting",
        images: [
          "/images/fashion-mens-charcoal.jpg",
          "/images/fashion-mens-side.jpg",
          "/images/fashion-mens-ivory.jpg",
          "/images/fashion-atelier.jpg",
        ],
        alt: "Charcoal bespoke suit in the DEstylique studio",
      },
      {
        title: "Ivory Double Breast",
        detail: "Cream jacket, tailored trouser • Custom made to measure",
        fulfillment: "bespoke",
        badge: "Bespoke Commission",
        ctaLabel: "Book Fitting",
        images: [
          "/images/fashion-mens-ivory.jpg",
          "/images/fashion-mens-charcoal.jpg",
          "/images/fashion-mens-side.jpg",
          "/images/fashion-atelier.jpg",
        ],
        alt: "Cream double-breasted bespoke jacket",
      },
      {
        title: "Atelier Cloth",
        detail: "Double-faced wool, cut on the form",
        fulfillment: "bespoke",
        badge: "Bespoke Commission",
        ctaLabel: "Book Fitting",
        images: [
          "/images/fashion-atelier.jpg",
          "/images/fashion-mens-charcoal.jpg",
          "/images/fashion-mens-ivory.jpg",
          "/images/fashion-mens-side.jpg",
        ],
        alt: "Tailoring cloth and a coat on a dress form",
      },
    ],
  },
  {
    id: "couture",
    title: "Luxury Women's Couture",
    text: "Evening and ceremony clothes made to one wearing, with the drape set in the fitting.",
    pieces: [
      {
        title: "Noir Column Couture",
        detail: "Silk crepe, antique-gold chain • Custom occasion commission",
        fulfillment: "bespoke",
        badge: "Couture Commission",
        ctaLabel: "Book Fitting",
        images: [
          "/images/fashion-noir.jpg",
          "/images/fashion-noir-side.jpg",
          "/images/fashion-champagne.jpg",
          "/images/fashion-indigo.jpg",
        ],
        alt: "Black silk column gown",
      },
      {
        title: "Champagne Drape Couture",
        detail: "Metallic chiffon • Custom occasion commission",
        fulfillment: "bespoke",
        badge: "Couture Commission",
        ctaLabel: "Book Fitting",
        images: [
          "/images/fashion-champagne.jpg",
          "/images/fashion-noir.jpg",
          "/images/fashion-noir-side.jpg",
          "/images/fashion-indigo.jpg",
        ],
        alt: "Champagne evening gown",
      },
      {
        title: "Indigo Geometry",
        detail: "Woven indigo, gold hem • Custom occasion commission",
        fulfillment: "bespoke",
        badge: "Couture Commission",
        ctaLabel: "Book Fitting",
        images: [
          "/images/fashion-indigo.jpg",
          "/images/fashion-noir-side.jpg",
          "/images/fashion-champagne.jpg",
          "/images/fashion-noir.jpg",
        ],
        alt: "Indigo couture gown with a gold hem",
      },
    ],
  },
];

export const estateServices = [
  {
    title: "Full construction",
    text: "Premium residential delivery, from drawing to keys, with one point of contact.",
  },
  {
    title: "Project management",
Use code with caution.
text: "Commercial and residential programmes reported so an owner can read them once a month.",
},
{
title: "Homes for sale",
text: "A short list. Price, place, and a conversation on WhatsApp before any viewing.",
},
];
export const estateStats = [
{ value: "11", label: "Years in practice" },
{ value: "03", label: "Sites in build" },
{ value: "28", label: "Homes delivered" },
];
export const estimateOptions = [
{ label: "Full Construction (Premium Residential)", rate: 450000 },
{ label: "Commercial Project Management", rate: 550000 },
{ label: "Luxury Renovation & Remodeling", rate: 250000 },
{ label: "Interior Architecture & Design", rate: 180000 },
] as const;