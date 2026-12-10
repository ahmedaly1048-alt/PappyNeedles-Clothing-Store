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
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  if (!Object.prototype.hasOwnProperty.call(categoryData, category)) {
    notFound();
  }

  const key = category as CategoryKey;
  const data = categoryData[key];
  const productCount = allProducts.filter((product) => product.category === key).length;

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

      <CategoryProducts category={key} />
      <Footer />
    </main>
  );
}
