"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface LookbookArticle {
  id: number;
  title: string;
  image: string;
  href: string;
  description: string;
  imagePosition?: string;
}

const articles: LookbookArticle[] = [
  {
    id: 1,
    title: "IMOLEAYO — THE LIGHT OF JOY",
    image: "/products/view-lookbook-imoleayo.png",
    href: "/collections/imoleayo",
    description:
      "A living autobiography rooted in Yoruba heritage, family, faith and the light that guides a creative journey. Aso-Oke and Adire meet contemporary silhouettes in a collection made to be felt.",
  },
  {
    id: 2,
    title: "TEMIDAYO — MINE IS JOY",
    image: "/products/temidayo-lookbook-final.png",
    href: "/category/mens#temidayo-story",
    imagePosition: "object-top",
    description:
      "The continuation of Imoleayo — The Light of Joy. Temidayo celebrates the resilience, sacrifice, and courage behind the journey from struggle to success, and the joy that follows.",
  },
  {
    id: 3,
    title: "ASO ALÁRÀBARÀ — MANY COLOURS",
    image: "/products/aso-alarabara-lookbook-final.png",
    href: "/category/mens#aso-alarabara-story",
    imagePosition: "object-top",
    description:
      "Inspired by Joseph’s coat of many colours, this collection reimagines a story of identity, distinction, faith, and enduring light through African textiles and craftsmanship.",
  },
  {
    id: 4,
    title: "4DCULTURE - HANDWOVEN GOODS",
    image: "https://pappyneedles.co.uk/wp-content/uploads/2026/01/IMG-20260120-WA00731.jpg",
    href: "/category/goods",
    description:
      "From Adire-inspired dyes to carefully crafted accessories, every piece celebrates African artistry. Natural textures, sculptural details, and handcrafted finishes give each design a story of its own.",
  },
];

export default function ViewLookbooks() {
  return (
    <section id="lookbook" className="w-full scroll-mt-24 bg-white text-black border-t border-b border-black select-none">
      {/* Top Header Bar */}
      <div className="px-6 py-5 sm:py-6 flex items-center justify-between border-b border-black bg-white">
        <h2 className="text-sm sm:text-lg font-black tracking-[0.2em] uppercase text-black font-sans">
          VIEW LOOKBOOKS
        </h2>

        <Link
          href="/collections/imoleayo"
          className="group inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-mono font-bold tracking-[0.14em] uppercase text-black hover:text-[#8f6f4d] transition-colors"
        >
          <span className="underline underline-offset-4">VIEW LOOKBOOK</span>
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
            &rarr;
          </span>
        </Link>
      </div>

      {/* Collection stories */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-black bg-white">
        {articles.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col h-full bg-white transition-colors"
          >
            {/* Article Editorial Image */}
            <Link
              href={item.href}
              className="relative aspect-[4/3.1] w-full bg-stone-100 overflow-hidden block"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className={`object-cover ${item.imagePosition || "object-center"} transition-transform duration-500 ease-out`}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </Link>

            {/* Article Content Area */}
            <div className="border-t border-black p-6 sm:p-7 md:p-8 flex flex-col justify-between flex-1 space-y-5 bg-white">
              <div className="space-y-3.5">
                {/* Title */}
                <h3 className="text-sm sm:text-[15px] font-black tracking-[0.16em] uppercase text-black font-sans line-clamp-1">
                  <Link href={item.href} className="hover:text-[#8f6f4d] transition-colors">
                    {item.title}
                  </Link>
                </h3>

                {/* Body Text */}
                <p className="font-mono text-xs sm:text-[12px] text-stone-800 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Read More Link */}
              <div className="pt-2">
                <Link
                  href={item.href}
                  className="group/btn inline-flex items-center gap-1.5 text-[10.5px] sm:text-xs font-mono font-bold tracking-[0.14em] uppercase text-black hover:text-[#8f6f4d] transition-colors cursor-pointer"
                >
                  <span className="underline underline-offset-4">READ MORE</span>
                  <span className="inline-block transition-transform duration-200 group-hover/btn:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
