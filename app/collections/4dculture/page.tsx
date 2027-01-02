import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { allProducts } from "../../lib/products";

export const metadata: Metadata = {
  title: "4DCulture: Where Heritage Meets Modern Fashion | PappyNeedles Culture",
  description:
    "Discover 4DCulture, PappyNeedles Culture's signature collection rooted in African heritage and contemporary fashion.",
};

const collectionProducts = allProducts.filter((product) =>
  [11, 12, 14, 15, 16].includes(product.id),
);

export default function FourDCultureCollectionPage() {
  return (
    <main className="min-h-screen bg-[#F5F3ED] text-stone-950">
      <div className="relative z-20">
        <Navbar />
      </div>

      <article className="mx-auto max-w-5xl px-6 pb-16 pt-28 sm:px-10 sm:pb-20 lg:px-12">
        <header className="border-b border-stone-300 pb-10">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#8f6f4d]">
            PappyNeedles Culture · Collection
          </p>
          <h1 className="mt-4 text-4xl font-black uppercase tracking-tight sm:text-6xl">
            4DCulture
          </h1>
          <p className="mt-3 text-xl font-semibold text-[#8f6f4d]">
            Where Heritage Meets Modern Fashion
          </p>
          <div className="mt-8 max-w-3xl space-y-5 text-base leading-8 text-stone-700">
            <p>
              Africa Root. Global Reach.
            </p>
            <p>
              4DCulture is the signature collection of PappyNeedles Culture,
              inspired by the richness of African heritage and the beauty of
              traditional Yoruba textiles, particularly Aso-Oke and Adire.
            </p>
            <p>
              The collection was born from a vision to take our cultural identity
              beyond traditional fashion and give it a fresh, contemporary expression.
              Through innovative designs, refined craftsmanship and modern silhouettes,
              we transform these heritage fabrics into distinctive jackets, clothing,
              bags and lifestyle pieces that connect tradition with today&apos;s global
              fashion scene.
            </p>
            <p>
              Every piece tells a story of identity, creativity and pride. 4DCulture
              is a celebration of where we come from and a statement that African
              heritage can be timeless, fashionable and globally relevant without
              losing its authenticity.
            </p>
            <p>
              More than fashion, it is our culture reimagined for the world.
            </p>
          </div>
        </header>

        <section className="pt-10" aria-labelledby="4dculture-products">
          <div className="mb-6">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#8f6f4d]">
              Shop the collection
            </p>
            <h2 id="4dculture-products" className="mt-2 text-2xl font-black uppercase tracking-tight">
              4DCulture Collection
            </h2>
          </div>
          <div className="grid grid-cols-2 border-l border-t border-black sm:grid-cols-3">
            {collectionProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="group border-b border-r border-black bg-white"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-stone-200">
                  <Image
                    src={product.images[0]}
                    alt={product.title}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 640px) 50vw, 33vw"
                  />
                </div>
                <div className="p-3 sm:p-4">
                  <h3 className="min-h-10 text-[10px] font-black uppercase tracking-[0.1em] sm:text-xs">
                    {product.title}
                  </h3>
                  <p className="mt-2 text-xs font-bold">{product.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>
      <Footer />
    </main>
  );
}
