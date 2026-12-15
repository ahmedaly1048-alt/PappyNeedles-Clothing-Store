import CheckoutVerification from "./CheckoutVerification";

export default async function CheckoutVerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ reference?: string | string[]; trxref?: string | string[] }>;
}) {
  const params = await searchParams;
  const value = params.reference ?? params.trxref;
  const reference = Array.isArray(value) ? value[0] : value;

  return <CheckoutVerification reference={reference} />;
}
