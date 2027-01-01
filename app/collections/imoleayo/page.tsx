import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import { allProducts } from "../../lib/products";

export const metadata: Metadata = {
  title: "Imoleayo: The Light of Joy | PappyNeedles Culture",
  description:
    "Discover Imoleayo, a collection rooted in Yoruba heritage, family, faith and contemporary African craftsmanship.",
};

const collectionProducts = allProducts.filter((product) =>
  [1, 2, 3, 4, 5, 9, 10].includes(product.id),
);

export default function ImoleayoCollectionPage() {
  return (
    <main className="min-h-screen bg-[#F5F3ED] text-stone-950">
      <div className="relative z-20">
        <Navbar />
      </div>

      <article className="mx-auto max-w-5xl px-6 pb-16 pt-28 sm:px-10 sm:pb-20 lg:px-12">
        <header className="border-b border-stone-300 pb-10">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#8f6f4d]">
            PappyNeedles Culture · Collection Story
          </p>
          <h1 className="mt-4 text-4xl font-black uppercase tracking-tight sm:text-6xl">
            Imoleayo
          </h1>
          <p className="mt-3 text-xl font-semibold text-[#8f6f4d]">The Light of Joy</p>
          <div className="mt-8 max-w-3xl space-y-5 text-base leading-8 text-stone-700">
            <p>
              Imoleayo is more than a collection; it is a living autobiography. In Yoruba
              culture of Southwestern Nigeria, Imoleayo translates to “The Light of Joy.” To
              me, it is a name rooted in divine illumination—a testament to the grace that has
              guided my hands since I first entered the world of fashion as a young dreamer.
            </p>
            <p>
              This collection is a bridge between memory and manifestation. The name itself is
              a family prayer, shared with my first sibling, whose unwavering support has been
              my North Star. Through her, and through my faith, I learned that even the most
              challenging paths lead toward the light.
            </p>
            <p>
              Imoleayo returns to the soul of African craftsmanship. By reimagining the
              structural richness of Aso-Oke and the storied patterns of Adire, the collection
              blends traditional history with contemporary silhouettes. These are pieces
              designed for the cross-generational spirit—where the wisdom of the old meets
              the energy of the young.
            </p>
            <p>
              This collection marks a definitive evolution in my creative journey. It
              represents my first independently conceived and directed runway show—a dream
              forged through resilience and brought to life through faith.
            </p>
            <p>
              Every stitch is a narrative; every texture is an emotional connection. Imoleayo
              is not merely designed to be worn—it is designed to be felt. It is an invitation
              to inhabit hope, elegance, and celebration.
            </p>
          </div>
          <p className="mt-8 font-mono text-sm font-bold uppercase leading-7 tracking-[0.12em] text-[#8f6f4d]">
            This is not simply fashion.
            <br />
            This is prayer in fabric.
            <br />
            This is joy in motion.
            <br />
            This is Imoleayo.
          </p>
        </header>

        <section className="pt-10" aria-labelledby="imoleayo-products">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#8f6f4d]">
                Shop the story
              </p>
              <h2 id="imoleayo-products" className="mt-2 text-2xl font-black uppercase tracking-tight">
                Imoleayo Collection
              </h2>
            </div>
            <Link
              href="/category/mens#imoleayo-story"
              className="text-xs font-bold uppercase tracking-[0.12em] underline underline-offset-4 hover:text-[#8f6f4d]"
            >
              Read story in men&apos;s collection
            </Link>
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
