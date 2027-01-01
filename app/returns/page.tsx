import type { Metadata } from "next";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Returns & Refund Policy | PappyNeedles Culture",
  description: "Returns, exchanges and refund information for PappyNeedles Culture.",
};

const policySections = [
  {
    title: "1. Returns",
    content:
      "We accept return requests within 14 days of delivery. Items must be unused, unworn, unwashed and returned in their original condition and packaging.",
  },
  {
    title: "2. Exchanges",
    content:
      "Exchanges are accepted within 14 days of delivery, subject to product availability. Customers are responsible for return shipping costs unless the exchange is due to an error on our part.",
  },
  {
    title: "3. Refunds",
    content:
      "Refunds may be issued for approved returns, defective products or incorrect orders. Once approved, refunds will be processed through the original payment method, generally within 7–14 business days.",
  },
  {
    title: "4. Damaged or Incorrect Orders",
    content:
      "If you receive a damaged, defective or incorrect item, please contact us within 48 hours of delivery with your order details and clear photographic evidence. We will review the issue and arrange an appropriate resolution.",
  },
  {
    title: "5. Non-Returnable Items",
    content:
      "Custom-made, personalised and made-to-measure products are not eligible for return or exchange unless they are defective or incorrectly supplied, subject to applicable consumer protection laws.",
  },
  {
    title: "6. Return Process",
    content:
      "To request a return, exchange or refund, please contact us with your order number and reason for the request.",
  },
];

export default function ReturnsPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F5F3ED] text-stone-950">
      <div className="relative z-20">
        <Navbar />
      </div>

      <article className="mx-auto max-w-4xl px-6 py-16 sm:px-10 sm:py-20 lg:py-24">
        <header className="mb-12 border-b border-stone-300 pb-8">
          <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-stone-500">
            PappyNeedles Culture
          </p>
          <h1 className="text-4xl font-black uppercase tracking-tight sm:text-5xl lg:text-6xl">
            Returns &amp; Refund Policy
          </h1>
        </header>

        <p className="mb-10 text-base leading-8 text-stone-700 sm:text-lg">
          At PappyNeedles Culture, customer satisfaction is important to us.
          We take pride in the quality, craftsmanship and details of every
          product we deliver.
        </p>

        <div className="space-y-9">
          {policySections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-3 text-xl font-black uppercase tracking-[0.08em] sm:text-2xl">
                {section.title}
              </h2>
              <p className="leading-7 text-stone-700 sm:text-base">
                {section.content}
              </p>
            </section>
          ))}
        </div>

        <section className="mt-12 border-t border-stone-300 pt-9">
          <h2 className="mb-4 text-xl font-black uppercase tracking-[0.08em]">
            Contact Information
          </h2>
          <div className="space-y-2 text-stone-700">
            <p>
              Email:{" "}
              <a
                href="mailto:culture@pappyneedles.co.uk"
                className="font-semibold underline decoration-stone-400 underline-offset-4 hover:text-[#8f6f4d]"
              >
                culture@pappyneedles.co.uk
              </a>
            </p>
            <p>
              Website:{" "}
              <a
                href="https://www.pappyneedlesculture.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline decoration-stone-400 underline-offset-4 hover:text-[#8f6f4d]"
              >
                www.pappyneedlesculture.com
              </a>
            </p>
          </div>

          <p className="mt-8 leading-7 text-stone-700">
            Thank you for shopping with PappyNeedles Culture. We appreciate
            your trust in our brand and craftsmanship.
          </p>
          <p className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.18em] text-stone-600">
            Africa root, Global reach.
          </p>
        </section>
      </article>

      <Footer />
    </main>
  );
}
