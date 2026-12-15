export async function GET(request: Request) {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    return Response.json({ error: "Paystack is not configured yet." }, { status: 503 });
  }

  const reference = new URL(request.url).searchParams.get("reference");
  if (!reference || !/^[A-Za-z0-9_-]{1,100}$/.test(reference)) {
    return Response.json({ error: "A valid payment reference is required." }, { status: 400 });
  }

  try {
    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      { headers: { Authorization: `Bearer ${secretKey}` } }
    );
    const result = (await response.json()) as {
      status?: unknown;
      data?: { status?: unknown; currency?: unknown; amount?: unknown };
    };

    if (!response.ok || result.status !== true || !result.data) {
      return Response.json(
        { error: "Paystack could not verify this payment. Please contact us if you were charged." },
        { status: 502 }
      );
    }

    if (
      result.data.status !== "success" ||
      result.data.currency !== "NGN" ||
      typeof result.data.amount !== "number" ||
      !Number.isSafeInteger(result.data.amount) ||
      result.data.amount <= 0
    ) {
      return Response.json({ paid: false, error: "Payment was not completed." });
    }

    return Response.json({ paid: true });
  } catch {
    return Response.json(
      { error: "Could not connect to Paystack to verify this payment." },
      { status: 502 }
    );
  }
}
