import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryProducts from "./CategoryProducts";
import { allProducts } from "../../lib/products";
import Footer from "../../components/Footer";

type CategoryKey = "mens" | "womens" | "goods";

const categoryData: Record<
  CategoryKey,
  { title: string; eyebrow: string; description: string; image: string }
> = {
  mens: {
    title: "Men's Collection",
    eyebrow: "PappyNeedles Culture",
    description:
      "Modern African menswear shaped by Yoruba heritage, expressive Aso Ofi, and refined contemporary tailoring.",
    image:
      "http://pappyneedles.co.uk/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-15-at-9.43.13-AM.jpeg",
  },
  womens: {
    title: "Women's Collection",
    eyebrow: "PappyNeedles Culture",
    description:
      "Timeless women's pieces inspired by Adire, Aso Ofi, movement, colour, and modern African elegance.",
    image:
      "https://pappyneedles.co.uk/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-15-at-6.32.56-PM.jpeg",
  },
  goods: {
    title: "Goods & Accessories",
    eyebrow: "PappyNeedles Culture",
    description:
      "Handcrafted bags, headwear, and heritage accessories carrying Aso Ofi craftsmanship into everyday life.",
    image:
      "http://pappyneedles.co.uk/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-16-at-10.11.19-PM-1.jpeg",
  },
};

export function generateStaticParams() {
  return [{ category: "mens" }, { category: "womens" }, { category: "goods" }];
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ filter?: string }>;
}) {
  const { category } = await params;
  const { filter } = await searchParams;

  if (!Object.prototype.hasOwnProperty.call(categoryData, category)) {
    notFound();
  }

  const key = category as CategoryKey;
  const data = categoryData[key];
  const productCount = allProducts.filter((product) => product.category === key).length;
  const initialFilter =
    filter === "new" ? "NEW" : filter === "trending" ? "TRENDING" : "ALL";

  return (
    <main className="min-h-screen bg-white text-black">
      <header className="sticky top-0 z-40 h-[72px] bg-[#EBE9E4]/95 backdrop-blur-sm border-b border-black px-6 sm:px-10 flex items-center justify-between">
        <Link
          href="/"
          className="text-[10.5px] font-mono font-bold tracking-[0.14em] uppercase hover:text-[#8f6f4d]"
        >
          Back to home
        </Link>
        <Link href="/" aria-label="PappyNeedles Culture home">
          <Image
            src="/logo.png"
            alt="PappyNeedles"
            width={388}
            height={388}
            priority
            className="h-50 w-102 object-contain brightness-0"
          />
        </Link>
        <span className="text-[10.5px] font-mono font-bold tracking-[0.14em] uppercase text-stone-600">
          {productCount} pieces
        </span>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[420px] border-b border-black">
        <div className="relative min-h-[420px] md:min-h-[520px] bg-stone-100 md:border-r border-black overflow-hidden">
          <Image
            src={data.image}
            alt={data.title}
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="flex items-center px-6 py-12 sm:px-12 lg:px-16 bg-[#EBE9E4]">
          <div className="max-w-xl space-y-5">
            <p className="text-[10.5px] font-mono font-bold tracking-[0.18em] uppercase text-[#8f6f4d]">
              {data.eyebrow}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight">
              {data.title}
            </h1>
            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-stone-700">
              {data.description}
            </p>
          </div>
        </div>
      </section>

      {key === "mens" && (
        <section className="border-b border-black bg-[#EBE9E4]">
          <div className="px-6 sm:px-10 lg:px-16 py-12 sm:py-16">
            <p className="text-[10px] font-mono font-bold tracking-[0.18em] uppercase text-[#8f6f4d]">
              Stories in the collection
            </p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 md:divide-x divide-black">
              <article
                id="imoleayo-story"
                className="mb-10 border-b border-black pb-10 md:col-span-2"
              >
                <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
                  Imoleayo
                </h2>
                <p className="mt-2 text-xs font-mono font-bold tracking-[0.12em] uppercase text-[#8f6f4d]">
                  The Light of Joy
                </p>
                <div className="mt-5 max-w-4xl space-y-4 text-sm leading-relaxed text-stone-700">
                  <p>
                    Imoleayo is more than a collection; it is a living autobiography. In the
                    Yoruba culture of Southwestern Nigeria, Imoleayo translates to “The Light
                    of Joy.” To me, it is a name rooted in divine illumination—a testament to
                    the grace that has guided my hands since I first entered the world of
                    fashion as a young dreamer.
                  </p>
                  <p>
                    This collection is a bridge between memory and manifestation. The name
                    itself is a family prayer, shared with my first sibling, whose unwavering
                    support has been my North Star. Through her, and through my faith, I learned
                    that even the most challenging paths lead toward the light.
                  </p>
                  <p>
                    Imoleayo returns to the soul of African craftsmanship. By reimagining the
                    structural richness of Aso-Oke and the storied patterns of Adire, the
                    collection blends traditional history with contemporary silhouettes.
                    These are pieces designed for the cross-generational spirit—where the
                    wisdom of the old meets the energy of the young.
                  </p>
                  <p>
                    This collection marks a definitive evolution in my creative journey. It
                    represents my first independently conceived and directed runway show—a
                    dream forged through resilience and brought to life through faith.
                  </p>
                  <p>
                    Every stitch is a narrative; every texture is an emotional connection.
                    Imoleayo is not merely designed to be worn—it is designed to be felt. It
                    is an invitation to inhabit hope, elegance, and celebration.
                  </p>
                </div>
                <p className="mt-6 font-mono text-xs font-bold uppercase leading-6 tracking-[0.12em] text-[#8f6f4d]">
                  This is not simply fashion.
                  <br />
                  This is prayer in fabric.
                  <br />
                  This is joy in motion.
                  <br />
                  This is Imoleayo.
                </p>
              </article>
              <article id="temidayo-story" className="scroll-mt-24 md:pr-10 pb-10 md:pb-0">
                <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                  Temidayo
                </h2>
                <p className="mt-2 text-xs font-mono font-bold tracking-[0.12em] uppercase text-[#8f6f4d]">
                  “Mine Is Joy”
                </p>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-stone-700">
                  <p>
                    Temidayo is the continuation of Imoleayo — The Light of Joy.
                    While Imoleayo represents the light that guides us, Temidayo
                    represents the joy that comes after the journey.
                  </p>
                  <p>
                    It tells the story of Africans who grew up through struggle,
                    hardship, sacrifice, and resilience. For those who came from
                    humble beginnings and fought their way to success, there
                    comes a moment when they can proudly say, “Temidayo — mine
                    is joy.”
                  </p>
                  <p>
                    This collection celebrates the journey from the struggle to
                    the breakthrough, reminding us that behind every success
                    story is courage, dedication, and perseverance. Temidayo is
                    a celebration of resilience, hope, and the joy of making it.
                  </p>
                </div>
              </article>

              <article id="aso-alarabara-story" className="scroll-mt-24 md:pl-10 pt-10 md:pt-0">
                <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                  Aso Aláràbarà
                </h2>
                <p className="mt-2 text-xs font-mono font-bold tracking-[0.12em] uppercase text-[#8f6f4d]">
                  “The Coat of Many Colours”
                </p>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-stone-700">
                  <p>
                    Aso Aláràbarà is inspired by the biblical story of Joseph and
                    his coat of many colours—one of the stories that stayed
                    with me while growing up.
                  </p>
                  <p>
                    Joseph was different among his brothers, yet his uniqueness
                    was part of his destiny. Even through betrayal, hardship,
                    and imprisonment, his light never went out. His coat became
                    a symbol of his identity, distinction, and the special
                    purpose placed upon his life.
                  </p>
                  <p>
                    Through Aso Aláràbarà, I reimagine that story through
                    African fashion, using our heritage, colours, textiles, and
                    craftsmanship to create pieces that make the wearer feel
                    different, confident, and special.
                  </p>
                  <p>
                    Aso Aláràbarà is more than clothing. It is a celebration of
                    identity, uniqueness, faith, and the enduring light within
                    every African.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
      )}

      <CategoryProducts
        key={`${key}-${initialFilter}`}
        category={key}
        initialFilter={initialFilter}
      />
      <Footer />
    </main>
  );
}
