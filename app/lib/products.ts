export interface ProductItem {
  id: number;
  title: string;
  category: "mens" | "womens" | "goods";
  price: string;
  isNew?: boolean;
  isTrending?: boolean;
  images: string[];
  // Extended fields for detail page
  description?: string;
  material?: string;
  fit?: string;
  care?: string;
  sizes?: string[];
  colour?: string;
  sku?: string;
}

export const allProducts: ProductItem[] = [
  {
    id: 1,
    title: "IMOLEAYO BOMBER JACKET",
    category: "mens",
    price: "₦150000",
    isNew: true,
    isTrending: true,
    images: [
      "/product1.jfif",
      "/product2.jfif",
      "/product3.jfif",
      "/product4.jfif",
      "/product5.jfif",
    ],
    description:
      "The Imoleayo Bomber Jacket in Sunset Ember marries heritage West African Aso Ofi textiles with contemporary streetwear outerwear. Tailored with structured ribbed trims and a vibrant sunset palette, this statement piece transitions effortlessly across seasons.",
    material: "Aso Ofi & Silk Blend with Satin Interior Lining",
    fit: "Relaxed Bomber Silhouette with Dropped Shoulders",
    care: "Specialist dry clean only. Do not tumble dry.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colour: "Sunset Ember / Multicolour",
    sku: "IMO-BMB-001",
  },
  {
    id: 2,
    title: "IMOLEAYO SUIT – BOLD STRIPE",
    category: "mens",
    price: "₦150000",
    isNew: true,
    isTrending: true,
    images: [
      "https://pappyneedles.co.uk/wp-content/uploads/2026/08/IMG_1889.JPG-scaled.jpeg"
    ],
    description:
      "Engineered with precision tailoring, the Imoleayo Bold Stripe Suit redefines modern African formalwear. Featuring sharp peak lapels and a striking graphic vertical stripe weave, it commands attention at galas and bespoke gatherings.",
    material: "100% Woven Cotton Canvas Blend",
    fit: "Modern Tailored Fit",
    care: "Dry clean only. Warm iron with pressing cloth.",
    sizes: ["38R", "40R", "42R", "44R", "46R"],
    colour: "Bold Stripe Indigo & Earth",
    sku: "IMO-SUT-002",
  },
  {
    id: 3,
    title: "IMOLEAYO SUIT – CLASSIC WEAVE",
    category: "mens",
    price: "₦150000",
    isNew: true,
    isTrending: false,
    images: [
      "http://pappyneedles.co.uk/wp-content/uploads/2026/08/IMG_1902.JPG-scaled.jpeg"
    ],
    description:
      "A timeless study in textile craftsmanship. The Imoleayo Classic Weave Suit showcases intricate artisanal geometric weave patterns, complete with horn buttons and unstructured soft shoulders for uncompromised elegance.",
    material: "Handcrafted Traditional Loomed Cotton",
    fit: "Classic European Cut with Contemporary Ease",
    care: "Dry clean only.",
    sizes: ["38R", "40R", "42R", "44R", "46R"],
    colour: "Natural Ochre & Slate",
    sku: "IMO-SUT-003",
  },
  {
    id: 4,
    title: "IMOLEAYO ADIRE SHIRT – SUN PATTERN",
    category: "mens",
    price: "₦50000",
    isNew: true,
    isTrending: true,
    images: [
      "https://pappyneedles.co.uk/wp-content/uploads/2026/07/WhatsApp-Image-2026-07-22-at-10.19.42-AM.jpeg"
    ],
    description:
      "The Imoleayo Adire Shirt celebrates ancient resist-dye techniques with an illuminating sun motif. Designed with fluid drape and a convertible camp collar, it pairs effortlessly with tailored trousers or denim.",
    material: "100% Breathable Rayon & Cotton Weave",
    fit: "Relaxed Resort Fit",
    care: "Hand wash cold with gentle detergent. Line dry in shade.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colour: "Sun Ochre & Sky Adire",
    sku: "IMO-SHR-004",
  },
  {
    id: 5,
    title: "IMOLEAYO PANTS – CLASSIC WEAVE",
    category: "mens",
    price: "₦100000",
    isNew: true,
    isTrending: false,
    images: [
      "http://pappyneedles.co.uk/wp-content/uploads/2026/07/WhatsApp-Image-2026-07-22-at-10.19.41-AM-1.jpeg"
    ],
    description:
      "Tailored trousers constructed from artisanal loomed fabric. Features an internal drawstring, front pleats, and a subtle taper down to the ankle for a clean, architectural silhouette.",
    material: "100% Midweight Loomed Cotton",
    fit: "Relaxed Tapered Leg",
    care: "Machine wash gentle cold or dry clean.",
    sizes: ["30", "32", "34", "36", "38"],
    colour: "Earthy Textured Weave",
    sku: "IMO-PNT-005",
  },
  {
    id: 6,
    title: "TEMIDAYO CARGO PANT",
    category: "mens",
    price: "₦100000",
    isNew: true,
    isTrending: true,
    images: [
      "http://pappyneedles.co.uk/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-15-at-9.43.13-AM.jpeg"
    ],
    description:
      "Temidayo means “Mine Is Joy” and continues the story of Imoleayo — The Light of Joy. This collection honours the resilience, sacrifice, and courage it takes to move from humble beginnings through struggle to success. The cargo pant pairs that story with considered utility: gusseted pockets, adjustable ankles, and reinforced stitching.",
    material: "Heavyweight Cotton Drill with Adire Utility Accents",
    fit: "High-Rise Wide Leg with Taper Option",
    care: "Machine wash cold inside out. Hang dry.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colour: "Olive & Indigo Patchwork",
    sku: "TEM-CRG-006",
  },
  {
    id: 7,
    title: "TEMIDAYO JACKET",
    category: "mens",
    price: "₦200000",
    isNew: false,
    isTrending: true,
    images: [
      "http://pappyneedles.co.uk/wp-content/uploads/2026/08/Gemini_Generated_Image_awan4lawan4lawan.png"
    ],
    description:
      "Temidayo means “Mine Is Joy”: the joy that follows a journey shaped by struggle, sacrifice, and perseverance. This structured jacket celebrates the courage behind every breakthrough, with expressive contrast panels, a heavy metal zipper, and a storm flap.",
    material: "Woven Heritage Cotton & Brushed Twill",
    fit: "Boxy Workwear Cut",
    care: "Professional dry clean only.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colour: "Navy & Rust Contrast",
    sku: "TEM-JCK-007",
  },
  {
    id: 8,
    title: "ASO ALÁRÀBARÀ JACKET",
    category: "mens",
    price: "₦200000",
    isNew: false,
    isTrending: true,
    images: [
      "https://pappyneedles.co.uk/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-15-at-9.39.51-AM.jpeg",
      "http://pappyneedles.co.uk/wp-content/uploads/2026/08/DSCF4670.jpg-scaled.jpeg"
    ],
    description:
      "Aso Aláràbarà — “The Coat of Many Colours” — draws inspiration from the story of Joseph. Its multicoloured Aso Ofi and considered craftsmanship celebrate identity, uniqueness, faith, and the enduring light within every African.",
    material: "100% Authentic Handwoven Aso Ofi",
    fit: "Relaxed Safari Cut with Adjustable Belt",
    care: "Specialist dry clean only.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colour: "Multicoloured Aso Ofi",
    sku: "ASO-SAF-008",
  },
  {
    id: 9,
    title: "Imoleayo Aso Ofi Co-ord Set",
    category: "womens",
    price: "₦100000",
    isNew: false,
    isTrending: true,
    images: [
      "https://pappyneedles.co.uk/wp-content/uploads/2026/08/Gemini_Generated_Image_7ki52w7ki52w7ki5.png",
      "https://pappyneedles.co.uk/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-15-at-6.32.56-PM.jpeg"
    ],
    description:
      "The Imoleayo Aso Ofi Co-ord Set brings modern geometric patterning to an effortless matching shirt and relaxed short. Crafted for understated occasions and easy everyday wear.",
    material: "100% Lightweight Summer Cotton",
    fit: "Relaxed Casual Co-ord",
    care: "Machine wash cold. Warm iron.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colour: "Monochrome & Indigo Geometric",
    sku: "4DC-CRD-009",
  },
  {
    id: 10,
    title: "Imoleayo Adire Ruffle Crop Set",
    category: "womens",
    price: "₦80000",
    isNew: true,
    isTrending: true,
    images: [
      "http://pappyneedles.co.uk/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-15-at-6.32.56-PM-2.jpeg",
      "http://pappyneedles.co.uk/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-15-at-7.07.12-PM-1.jpeg"
    ],
    description:
      "A celebration of vibrant movement. The Imoleayo Ruffle Crop Set pairs an asymmetrical tiered ruffle crop top with matching high-waisted shorts, handcrafted in traditional indigo-dyed Adire cotton.",
    material: "100% Artisanal Adire Cotton",
    fit: "Fitted Bodice with Flared Ruffle Sleeves",
    care: "Hand wash cold, air dry in shade.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colour: "Deep Indigo & Rust Ruffle",
    sku: "IMO-RFL-010",
  },
  {
    id: 11,
    title: "4D Culture Aso Ofi Duffle Bag",
    category: "goods",
    price: "₦80000",
    isNew: false,
    isTrending: true,
    images: [
      "http://pappyneedles.co.uk/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-16-at-10.11.19-PM-1.jpeg"
    ],
    description:
      "Crafted for the modern traveller, this 4D Culture duffel combines handwoven Aso Ofi textile with refined leather details, sturdy brass hardware, and a versatile adjustable strap.",
    material: "Heavyweight Aso Ofi Canvas & Genuine Full-Grain Leather",
    fit: "Travel Utility Duffel (50cm x 28cm x 28cm)",
    care: "Spot clean canvas with gentle sponge. Leather conditioner on trim.",
    sizes: ["ONE SIZE"],
    colour: "Terracotta & Indigo Stripe",
    sku: "4DC-BAG-011",
  },
  {
    id: 12,
    title: "4D Culture Aso Ofi Fila",
    category: "goods",
    price: "₦30000",
    isNew: false,
    isTrending: true,
    images: [
      "http://pappyneedles.co.uk/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-16-at-10.11.31-PM.jpeg",
      "http://pappyneedles.co.uk/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-16-at-10.11.20-PM.jpeg"
    ],
    description:
      "The 4D Culture Fila offers a contemporary finishing touch to native and modern looks alike. Handwoven Aso Ofi forms a structured traditional silhouette with expressive diagonal striping.",
    material: "100% Handwoven Rigid Aso Ofi",
    fit: "Traditional Yoruba Fila Shape",
    care: "Dry clean or gentle spot clean only.",
    sizes: ["S", "M", "L"],
    colour: "Navy & Coral Stripe",
    sku: "4DC-FIL-012",
  },
  {
    id: 13,
    title: "Royal Damask Embroidery Agbada",
    category: "goods",
    price: "₦400000",
    isNew: false,
    isTrending: true,
    images: [
      "https://pappyneedles.co.uk/wp-content/uploads/2026/08/Gemini_Generated_Image_nxqu3fnxqu3fnxqu.png",
      "https://pappyneedles.co.uk/wp-content/uploads/2026/08/Gemini_Generated_Image_vc9fhxvc9fhxvc9f.png",
      "https://pappyneedles.co.uk/wp-content/uploads/2026/08/Gemini_Generated_Image_5eo6d05eo6d05eo6.png"
    ],
    description:
      "The pinnacle of ceremonial prestige. This 3-piece Agbada ensemble is handwoven from royal-grade Aso Ofi and adorned with lavish, dense silk thread embroidery across the chest and back. Includes matching Buba and Sokoto.",
    material: "Royal-Grade Handwoven Aso Ofi with Metallic & Silk Threading",
    fit: "Majestic Flowing Agbada Cut",
    care: "Specialist ceremonial dry clean only. Store flat in garment bag.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colour: "Royal Gold & Metallic Bronze",
    sku: "ASO-AGB-013",
  },
  {
    id: 14,
    title: "4DCulture Backpack",
    category: "goods",
    price: "₦60000",
    isNew: true,
    isTrending: true,
    images: [
      "/newp6.jpeg",
      "/newp8.jpeg",
      "/newp9.jpeg",
    ],
    description:
      "The 4DCulture Backpack combines bold striped textile with structured leather accents for an expressive everyday carry.",
    material: "Striped Woven Aso Ofi with Leather Accents",
    fit: "Structured Backpack",
    care: "Spot clean with a damp cloth. Do not machine wash.",
    sizes: ["ONE SIZE"],
    colour: "Navy, Blue & Orange Stripe",
    sku: "4DC-BPK-014",
  },
  {
    id: 15,
    title: "4DCulture Purse",
    category: "goods",
    price: "₦30000",
    isNew: true,
    isTrending: true,
    images: [
      "/newp3.jpeg",
      "/newp4.jpeg",
      "/newp5.jpeg",
    ],
    description:
      "A statement 4DCulture purse finished in richly woven stripes and accented with polished hardware.",
    material: "Woven Striped Textile with Leather Accents",
    fit: "Compact Shoulder Purse",
    care: "Spot clean only. Store in a dust bag.",
    sizes: ["ONE SIZE"],
    colour: "Navy, Blue & Orange Stripe",
    sku: "4DC-PUR-015",
  },
  {
    id: 16,
    title: "4DCulture Totebag",
    category: "goods",
    price: "₦20000",
    isNew: true,
    isTrending: true,
    images: [
      "/newp1.jpeg",
      "/newp2.jpeg",
      "/newp7.jpeg",
    ],
    description:
      "The 4DCulture Totebag is designed for effortless everyday use, featuring bold heritage stripes and comfortable carry handles.",
    material: "Woven Striped Textile with Reinforced Handles",
    fit: "Roomy Everyday Tote",
    care: "Spot clean only. Air dry in shade.",
    sizes: ["ONE SIZE"],
    colour: "Navy, Blue & Orange Stripe",
    sku: "4DC-TOT-016",
  },
];

export function getProductById(id: number): ProductItem | undefined {
  return allProducts.find((p) => p.id === id);
}
