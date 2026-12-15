"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/app/context/CartContext";

interface VerificationState {
  status: "verifying" | "success" | "failed";
  message: string;
}

export default function CheckoutVerification({ reference }: { reference?: string }) {
  const { clearCart } = useCart();
  const [verification, setVerification] = useState<VerificationState>({
    status: "verifying",
    message: "Confirming your payment with Paystack…",
  });

  useEffect(() => {
    let active = true;

    const verifyPayment = async () => {
      if (!reference) {
        setVerification({ status: "failed", message: "No payment reference was provided." });
        return;
      }

      try {
        const response = await fetch(
          `/api/paystack/verify?${new URLSearchParams({ reference })}`
        );
        const result: { paid?: boolean; error?: string } = await response.json();

        if (!response.ok || !result.paid) {
          throw new Error(result.error || "We could not confirm your payment.");
        }

        if (active) {
          clearCart();
          setVerification({ status: "success", message: "Your payment was confirmed." });
        }
      } catch (error) {
        if (active) {
          setVerification({
            status: "failed",
            message: error instanceof Error ? error.message : "We could not confirm your payment.",
          });
        }
      }
    };

    void verifyPayment();
    return () => {
      active = false;
    };
  }, [clearCart, reference]);

  return (
    <main className="min-h-screen bg-[#EBE9E4] px-6 flex items-center justify-center">
      <section className="w-full max-w-lg bg-white border border-black p-8 sm:p-12 text-center">
        <p className="text-[10px] font-mono font-bold tracking-[0.18em] uppercase text-[#8f6f4d]">
          PappyNeedles Culture
        </p>
        <h1 className="mt-5 text-2xl sm:text-3xl font-black tracking-tight uppercase">
          {verification.status === "success"
            ? "Order confirmed"
            : verification.status === "verifying"
              ? "Checking payment"
              : "Payment not confirmed"}
        </h1>
        <p role={verification.status === "failed" ? "alert" : "status"} className="mt-4 text-sm text-stone-600">
          {verification.message}
        </p>
        {verification.status !== "verifying" && (
          <Link
            href="/"
            className="inline-block mt-8 bg-black px-6 py-3 text-xs font-black tracking-[0.16em] uppercase text-white hover:bg-stone-800"
          >
            {verification.status === "success" ? "Continue shopping" : "Return to store"}
          </Link>
        )}
      </section>
    </main>
  );
}
