import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Sale | PappyNeedles Culture",
  description: "Browse current PappyNeedles Culture collections and sale availability.",
};

export default function SalePage() {
  return (
    <main className="min-h-screen bg-[#F5F3ED] text-stone-950">
      <div className="relative z-20">
        <Navbar />
      </div>
      <section className="mx-auto max-w-3xl px-6 pb-20 pt-32 text-center sm:px-10">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#8f6f4d]">
          PappyNeedles Culture
        </p>
        <h1 className="mt-4 text-4xl font-black uppercase tracking-tight sm:text-5xl">
          Sale &amp; Offers
        </h1>
        <p className="mt-6 leading-7 text-stone-700">
          No sale items are currently listed. Explore the latest pieces across our collections,
          and check back for future offers.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/category/mens"
            className="border border-black bg-black px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#8f6f4d]"
          >
            Shop Men&apos;s
          </Link>
          <Link
            href="/category/womens"
            className="border border-black px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] hover:bg-black hover:text-white"
          >
            Shop Women&apos;s
          </Link>
          <Link
            href="/category/goods"
            className="border border-black px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] hover:bg-black hover:text-white"
          >
            Shop Goods
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
