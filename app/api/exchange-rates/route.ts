import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const to = (searchParams.get('to') || 'PKR').toUpperCase();
  const apiKey = (process.env.EXCHANGE_RATE_API || '').replace(/['"]/g, '').trim();

  if (to === 'NGN') {
    return NextResponse.json({
      result: 'success',
      base_code: 'NGN',
      target_code: to,
      conversion_rate: 1,
    });
  }

  try {
    const url = apiKey
      ? `https://v6.exchangerate-api.com/v6/${apiKey}/pair/NGN/${to}`
      : `https://open.er-api.com/v6/latest/NGN`;
    const res = await fetch(url, { cache: 'no-store' });
    const data = await res.json();
    if (apiKey) {
      return NextResponse.json(data);
    }

    const conversionRate = data?.rates?.[to];
    return NextResponse.json({
      result: conversionRate ? 'success' : 'error',
      base_code: 'NGN',
      target_code: to,
      conversion_rate: conversionRate,
    });
  } catch (error) {
    console.error('Exchange rate API error:', error);
    return NextResponse.json(
      { result: 'error', conversion_rate: 1, error: String(error) },
      { status: 500 }
    );
  }
}
