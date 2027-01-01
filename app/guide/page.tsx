import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Style & Care Guides | PappyNeedles Culture",
  description:
    "Sizing, styling, fabric, garment care, occasion and custom-order guidance from PappyNeedles Culture.",
};

const guides = [
  {
    id: "size-guide",
    number: "01",
    title: "Size Guide",
    subtitle: "Find Your Perfect Fit",
    paragraphs: [
      "The perfect outfit starts with the perfect fit. Our size guide is designed to help you select the right size and enjoy the comfort, confidence and elegance that come with a well-fitted garment.",
    ],
    groups: [
      {
        title: "How to Take Your Measurements",
        intro:
          "For the most accurate measurements, use a flexible measuring tape and ensure it sits comfortably against your body without being too tight.",
        items: [
          "Chest/Bust: Measure around the fullest part of your chest or bust.",
          "Shoulder: Measure from one shoulder edge to the other across your back.",
          "Waist: Measure around your natural waistline.",
          "Hip: Measure around the fullest part of your hips.",
          "Sleeve Length: Measure from your shoulder point to your desired sleeve length.",
          "Length: Measure from the highest shoulder point down to your preferred garment length.",
          "Trouser Length: Measure from your waistline down to your desired trouser length.",
        ],
      },
      {
        title: "Choosing Your Size",
        paragraphs: [
          "We recommend checking your measurements before placing an order. Our collections may feature different fits, including regular, relaxed and tailored silhouettes.",
          "For bespoke and made-to-measure orders, please provide accurate measurements to help us achieve your preferred fit.",
          "If you are unsure about your measurements or sizing, contact our team for guidance before placing your order.",
        ],
      },
    ],
  },
  {
    id: "style-guide",
    number: "02",
    title: "Style Guide",
    subtitle: "Define Your Style. Wear Your Culture.",
    paragraphs: [
      "Style is a form of self-expression. At PappyNeedles Culture, we bring together African heritage, contemporary fashion and timeless elegance to create pieces that allow you to express your individuality.",
    ],
    groups: [
      {
        title: "Styling Your Pieces",
        items: [
          "Aso-Oke & Adire Jackets: Pair heritage-inspired jackets with well-fitted trousers, plain shirts, denim or simple footwear. Allow the fabric and craftsmanship to take centre stage.",
          "Traditional & Contemporary Wear: Combine carefully selected accessories, footwear and complementary colours to create a balanced look.",
          "Suits & Formal Wear: Pair well-fitted suits with clean shirts and considered accessories. Pay attention to proportions, colour coordination and finishing.",
          "Casual & Everyday Wear: Keep your look effortless with comfortable shirts, trousers, jackets and accessories. Simple combinations can make a lasting impression.",
        ],
      },
      {
        title: "Styling Tips",
        items: [
          "Choose colours that complement each other.",
          "Pay attention to fit and proportions.",
          "Avoid unnecessary accessories when wearing statement pieces.",
          "Dress appropriately for the occasion.",
          "Wear every outfit with confidence.",
        ],
      },
    ],
    closing: "CLASS. STYLE. ELEGANCE.",
  },
  {
    id: "fabric-guide",
    number: "03",
    title: "Fabric & Craftsmanship Guide",
    subtitle: "Discover the Story Behind the Fabric",
    paragraphs: [
      "Every fabric has a story, and every detail reflects a tradition of creativity and craftsmanship. At PappyNeedles Culture, we celebrate African textiles by incorporating traditional materials and techniques into contemporary fashion.",
    ],
    groups: [
      {
        title: "Understanding Our Fabrics",
        items: [
          "Aso-Oke: A traditional Yoruba handwoven textile known for its distinctive texture, patterns and cultural significance. Traditionally used for special occasions and ceremonial clothing, it continues to inspire contemporary fashion.",
          "Adire: A traditional Yoruba textile-dyeing art known for distinctive patterns and creative designs. Different resist-dyeing techniques create beautiful patterns, making each design unique.",
          "Batik: A textile art that uses wax-resist dyeing techniques to create decorative patterns and designs, offering possibilities for contemporary clothing and artistic expression.",
        ],
      },
      {
        title: "Our Approach to Craftsmanship",
        paragraphs: [
          "We appreciate the process behind every creation, from fabric selection and design development to cutting, construction and finishing.",
          "Our aim is to preserve the beauty of African textile heritage while presenting it through modern designs that can be appreciated across generations and cultures.",
        ],
      },
    ],
    closing:
      "Heritage is our inspiration. Craftsmanship is our language. Modern elegance is our expression.",
  },
  {
    id: "care-guide",
    number: "04",
    title: "Care & Maintenance Guide",
    subtitle: "Keep Your Pieces Looking Their Best",
    paragraphs: [
      "Proper garment care helps preserve the appearance, structure and quality of your clothing. Different fabrics require different care methods. Check the garment’s care label and follow the specific instructions provided.",
    ],
    groups: [
      {
        title: "Washing",
        items: [
          "Always check the garment’s care instructions before washing.",
          "Separate light and dark-coloured garments.",
          "Avoid harsh detergents on delicate fabrics.",
          "Use professional dry cleaning where recommended.",
        ],
      },
      {
        title: "Ironing & Steaming",
        items: [
          "Check the recommended ironing temperature.",
          "Use a pressing cloth when necessary.",
          "Avoid applying excessive heat directly to delicate or textured fabrics.",
          "Steam carefully where suitable.",
        ],
      },
      {
        title: "Storage",
        items: [
          "Store garments in a clean, dry and well-ventilated space.",
          "Use suitable hangers to maintain the shape of jackets and suits.",
          "Fold delicate traditional fabrics carefully.",
          "Keep clothing away from excessive moisture and direct sunlight.",
        ],
      },
      {
        title: "Caring for Aso-Oke & Adire",
        paragraphs: [
          "These fabrics may require special attention depending on their construction, dyeing process and finishing. We recommend professional fabric-care services where necessary, particularly for delicate, handwoven or specially dyed pieces.",
          "When in doubt, consult a professional cleaner before washing or treating your garment.",
        ],
      },
    ],
  },
  {
    id: "occasion-guide",
    number: "05",
    title: "Occasion & Dressing Guide",
    subtitle: "Dress for the Moment. Make It Memorable.",
    paragraphs: [
      "Every occasion presents an opportunity to express your personality and style. Whether you are attending a traditional celebration, formal gathering or casual event, dressing well should always feel effortless.",
    ],
    groups: [
      {
        title: "What to Wear",
        items: [
          "Traditional Celebrations: Explore traditional-inspired collections, including Agbada and contemporary African outfits, for weddings, cultural celebrations and special ceremonies.",
          "Weddings & Special Events: Make an impression with carefully tailored suits, statement jackets and distinctive traditional pieces.",
          "Corporate & Formal Occasions: Choose refined suits, shirts and coordinated outfits that communicate confidence and sophistication.",
          "Casual & Social Events: Keep things relaxed with contemporary shirts, trousers, jackets and accessories that reflect your personal style.",
          "Cultural & Fashion Events: Celebrate African heritage with Aso-Oke and Adire-inspired collections that bring traditional craftsmanship into modern fashion.",
        ],
      },
    ],
    closing:
      "At PappyNeedles Culture, we believe every occasion deserves a thoughtful expression of style.",
  },
  {
    id: "custom-orders",
    number: "06",
    title: "Custom Orders Guide",
    subtitle: "Made With You. Designed Around You.",
    paragraphs: [
      "Our custom-order service allows you to bring your ideas to life through personalised designs, carefully selected fabrics and considered craftsmanship.",
    ],
    groups: [
      {
        title: "How to Place a Custom Order",
        items: [
          "1. Share Your Idea: Contact our team with your preferred design, inspiration pictures or description of what you would like us to create.",
          "2. Discuss Your Requirements: We will discuss your preferred style, fabric, colour, measurements and other design details.",
          "3. Confirm Your Order: Once the design and pricing have been agreed upon, your order will be confirmed in accordance with our payment terms.",
          "4. Production: Our team will begin working on your piece, paying attention to the agreed design and finishing details.",
          "5. Delivery: Once completed, your order will be prepared for dispatch or collection, depending on your delivery arrangement.",
        ],
      },
      {
        title: "Important Information",
        items: [
          "Custom orders are produced according to agreed specifications.",
          "Production timelines depend on the design and availability of materials.",
          "Accurate measurements are important for made-to-measure garments.",
          "Changes to confirmed designs may affect production timelines and costs.",
          "Custom-order payment and cancellation terms will be communicated before confirmation.",
        ],
      },
    ],
    closing: "Ready to create something unique? We would love to bring your ideas to life.",
  },
];

export default function GuidePage() {
  return (
    <main className="min-h-screen bg-[#F5F3ED] text-stone-950">
      <div className="relative z-20">
        <Navbar />
      </div>
      <article className="mx-auto w-full min-w-0 max-w-5xl px-6 pb-16 pt-28 sm:px-10 sm:pb-20 lg:px-12">
        <header className="border-b border-stone-300 pb-9">
          <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#8f6f4d]">
            PappyNeedles Culture
          </p>
          <h1 className="text-4xl font-black uppercase tracking-tight sm:text-5xl lg:text-6xl">
            Style &amp; Care Guides
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-stone-700 sm:text-lg">
            At PappyNeedles Culture, we believe great style goes beyond what you wear. It is
            about understanding your clothing, appreciating craftsmanship and expressing
            yourself with confidence.
          </p>
          <p className="mt-3 max-w-3xl leading-7 text-stone-700">
            Our guides help you make informed choices, discover new ways to style your outfits
            and keep your pieces looking their best. Explore sizing, styling, fabrics, garment
            care, occasions and custom orders.
          </p>
          <nav aria-label="Guide sections" className="mt-8 flex flex-wrap gap-2">
            {guides.map((guide) => (
              <Link
                key={guide.id}
                href={`#${guide.id}`}
                className="border border-stone-400 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] hover:border-black hover:bg-black hover:text-white"
              >
                {guide.title}
              </Link>
            ))}
          </nav>
        </header>

        <div className="divide-y divide-stone-300">
          {guides.map((guide) => (
            <section
              key={guide.id}
              id={guide.id}
              className="min-w-0 scroll-mt-24 py-10 sm:py-12"
            >
              <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,220px)_minmax(0,1fr)]">
                <div className="min-w-0">
                  <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#8f6f4d]">
                    GUIDE {guide.number}
                  </p>
                  <h2 className="mt-3 break-words text-2xl font-black uppercase tracking-tight sm:text-3xl lg:text-2xl">
                    {guide.title}
                  </h2>
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold">{guide.subtitle}</h3>
                  <div className="mt-4 space-y-4 leading-7 text-stone-700">
                    {guide.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-8 space-y-7">
                    {guide.groups.map((group) => (
                      <div key={group.title}>
                        <h4 className="mb-3 text-sm font-black uppercase tracking-[0.1em]">
                          {group.title}
                        </h4>
                        {"intro" in group && (
                          <p className="mb-3 leading-7 text-stone-700">{group.intro}</p>
                        )}
                        {"items" in group && group.items && (
                          <ul className="space-y-2 leading-7 text-stone-700">
                            {group.items.map((item) => (
                              <li key={item} className="flex gap-3">
                                <span aria-hidden="true" className="text-[#8f6f4d]">—</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {"paragraphs" in group && group.paragraphs && (
                          <div className="space-y-3 leading-7 text-stone-700">
                            {group.paragraphs.map((paragraph) => (
                              <p key={paragraph}>{paragraph}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  {guide.closing && (
                    <p className="mt-7 font-mono text-xs font-bold uppercase leading-6 tracking-[0.12em] text-[#8f6f4d]">
                      {guide.closing}
                    </p>
                  )}
                  {guide.id === "custom-orders" && (
                    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                      <a
                        href="mailto:culture@pappyneedles.co.uk?subject=Custom%20order%20enquiry"
                        className="font-semibold underline underline-offset-4 hover:text-[#8f6f4d]"
                      >
                        Email: culture@pappyneedles.co.uk
                      </a>
                      <a
                        href="https://www.pappyneedlesculture.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline underline-offset-4 hover:text-[#8f6f4d]"
                      >
                        www.pappyneedlesculture.com
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </section>
          ))}
        </div>

        <section className="border-t border-stone-300 pt-8">
          <h2 className="text-xl font-black uppercase tracking-[0.08em]">Need More Assistance?</h2>
          <p className="mt-3 leading-7 text-stone-700">
            We are always happy to help you make the right choice. For questions about sizing,
            styling, fabrics, garment care or custom orders, contact our customer support team.
          </p>
          <a
            href="mailto:culture@pappyneedles.co.uk"
            className="mt-4 inline-block font-semibold underline underline-offset-4 hover:text-[#8f6f4d]"
          >
            Contact PappyNeedles Culture
          </a>
          <p className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.18em] text-stone-600">
            CLASS. STYLE. ELEGANCE. · Africa root, Global reach.
          </p>
        </section>
      </article>
      <Footer />
    </main>
  );
}
