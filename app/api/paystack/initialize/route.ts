import { allProducts } from "@/app/lib/products";

interface CheckoutItem {
  productId: number;
  quantity: number;
  size: string;
  unitAmountKobo: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseCheckoutItems(value: unknown): CheckoutItem[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > 50) {
    return null;
  }

  const items: CheckoutItem[] = [];
  for (const item of value) {
    if (
      !isRecord(item) ||
      typeof item.productId !== "number" ||
      !Number.isInteger(item.productId) ||
      typeof item.quantity !== "number" ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 20 ||
      typeof item.size !== "string"
    ) {
      return null;
    }

    const product = allProducts.find((candidate) => candidate.id === item.productId);
    if (!product || !product.sizes?.includes(item.size)) {
      return null;
    }

    const unitAmountKobo = Math.round(
      Number(product.price.replace(/[^\d.]/g, "")) * 100
    );
    if (!Number.isSafeInteger(unitAmountKobo) || unitAmountKobo <= 0) {
      return null;
    }

    items.push({
      productId: product.id,
      quantity: item.quantity,
      size: item.size,
      unitAmountKobo,
    });
  }

  return items;
}

export async function POST(request: Request) {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    return Response.json({ error: "Paystack is not configured yet." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid checkout request." }, { status: 400 });
  }

  if (
    !isRecord(body) ||
    typeof body.email !== "string" ||
    body.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)
  ) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const items = parseCheckoutItems(body.items);
  if (!items) {
    return Response.json({ error: "Your bag contains an invalid item. Please review it." }, { status: 400 });
  }

  const amountInKobo = items.reduce((total, item) => {
    return total + item.unitAmountKobo * item.quantity;
  }, 0);

  if (!Number.isSafeInteger(amountInKobo) || amountInKobo <= 0) {
    return Response.json({ error: "The order total is invalid." }, { status: 400 });
  }

  let callbackUrl: string;
  try {
    const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
    if (!configuredSiteUrl && process.env.NODE_ENV === "production") {
      return Response.json(
        { error: "Set NEXT_PUBLIC_SITE_URL to your public store URL before accepting payments." },
        { status: 500 }
      );
    }
    const siteUrl = configuredSiteUrl || new URL(request.url).origin;
    const site = new URL(siteUrl);
    if (site.protocol !== "https:" && site.protocol !== "http:") {
      throw new Error("Unsupported site URL protocol.");
    }
    callbackUrl = new URL("/checkout/verify", site).toString();
  } catch {
    return Response.json({ error: "The checkout callback URL is not configured correctly." }, { status: 500 });
  }

  try {
    const response = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: body.email,
        amount: amountInKobo,
        currency: "NGN",
        callback_url: callbackUrl,
      }),
    });
    const result = (await response.json()) as {
      status?: unknown;
      data?: { authorization_url?: unknown };
    };

    if (
      !response.ok ||
      result.status !== true ||
      typeof result.data?.authorization_url !== "string"
    ) {
      return Response.json(
        { error: "Paystack could not initialize the transaction. Please try again." },
        { status: 502 }
      );
    }

    return Response.json({ authorizationUrl: result.data.authorization_url });
  } catch {
    return Response.json(
      { error: "Could not connect to Paystack. Please try again." },
      { status: 502 }
    );
  }
}
