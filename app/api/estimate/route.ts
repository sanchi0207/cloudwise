import { NextResponse } from 'next/server';
import { estimate } from '@/lib/engine';
export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (body.users !== undefined && Number(body.users) < 1) return NextResponse.json({error:'Users must be at least 1.'},{status:400});
    if (body.traffic && (!Array.isArray(body.traffic) || body.traffic.length !== 24)) return NextResponse.json({error:'Traffic must contain exactly 24 hourly values.'},{status:400});
    return NextResponse.json(estimate(body));
  } catch { return NextResponse.json({error:'Invalid JSON request.'},{status:400}); }
}
