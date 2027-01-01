export async function GET(request: Request) {
  const headers = request.headers;
  const country =
    headers.get("x-vercel-ip-country") ||
    headers.get("cf-ipcountry") ||
    headers.get("x-country") ||
    "";

  return Response.json({ country: country.trim().toUpperCase() || null });
}
