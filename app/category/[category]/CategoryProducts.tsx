"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark } from "lucide-react";
import { allProducts, type ProductItem } from "../../lib/products";
import { useCurrency } from "../../context/CurrencyContext";

type Filter = "ALL" | "NEW" | "TRENDING";

export default function CategoryProducts({
  category,
  initialFilter = "ALL",
}: {
  category: "mens" | "womens" | "goods";
  initialFilter?: Filter;
}) {
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const { formatPrice } = useCurrency();

  const products = useMemo(() => {
    const categoryProducts = allProducts.filter((product) => product.category === category);

    if (filter === "NEW") return categoryProducts.filter((product) => product.isNew);
    if (filter === "TRENDING") return categoryProducts.filter((product) => product.isTrending);
    return categoryProducts;
  }, [category, filter]);

  return (
    <section className="w-full bg-white">
      <div className="px-6 sm:px-10 lg:px-16 py-5 border-b border-black flex items-center justify-between">
        <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-stone-600">
          {products.length} {products.length === 1 ? "Product" : "Products"}
        </p>

        <div className="inline-flex border border-black text-[9px] font-bold tracking-[0.14em] uppercase">
          {(["ALL", "NEW", "TRENDING"] as const).map((item, index) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`px-3 py-2 cursor-pointer ${
                index < 2 ? "border-r border-black" : ""
              } ${filter === item ? "bg-black text-white" : "bg-white text-black hover:bg-stone-100"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} formatPrice={formatPrice} />
          ))}
        </div>
      ) : (
        <div className="px-6 py-24 text-center border-b border-black">
          <p className="text-sm font-mono uppercase tracking-[0.14em] text-stone-600">
            No products match this filter.
          </p>
        </div>
      )}
    </section>
  );
}

function ProductCard({
  product,
  formatPrice,
}: {
  product: ProductItem;
  formatPrice: (price: string | number) => string;
}) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="group relative border-r border-b border-black bg-white">
      <Link
        href={`/product/${product.id}`}
        aria-label={`View ${product.title}`}
        className="absolute inset-0 z-10"
      />
      <div className="relative aspect-[3/4] bg-stone-100 overflow-hidden">
        <Image
          src={product.images[0] || "/products/p1.jpg"}
          alt={product.title}
          fill
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 1024px) 50vw, 25vw"
        />
      </div>

      <button
        type="button"
        aria-label={saved ? `Remove ${product.title} from saved items` : `Save ${product.title}`}
        onClick={() => setSaved((current) => !current)}
        className={`absolute top-3 right-3 z-20 w-8 h-8 rounded-full border border-black flex items-center justify-center transition-colors ${
          saved ? "bg-black text-white" : "bg-white text-black hover:bg-black hover:text-white"
        }`}
      >
        <Bookmark size={14} className={saved ? "fill-white" : ""} />
      </button>

      <div className="border-t border-black px-3.5 py-4 group-hover:bg-stone-50 transition-colors">
        <h2 className="text-[10.5px] sm:text-xs font-black tracking-[0.12em] uppercase line-clamp-2 min-h-8">
          {product.title}
        </h2>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs font-bold">{formatPrice(product.price)}</span>
          <span className="text-[10px] font-black tracking-[0.14em] uppercase text-[#8f6f4d]">
            View
          </span>
        </div>
      </div>
    </article>
  );
}
